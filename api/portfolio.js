const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');

const DEFAULT_PIN = '122708';
const STATE_ID = 'default';
const MEDIA_BUCKET = 'portfolio-media';

function sendJson(res, statusCode, payload) {
    res.status(statusCode).json(payload);
}

function getExpectedPin() {
    return (process.env.EDIT_PIN || DEFAULT_PIN).trim();
}

function isPinValid(inputPin) {
    if (typeof inputPin !== 'string') return false;
    const expected = getExpectedPin();
    const a = Buffer.from(inputPin.trim(), 'utf8');
    const b = Buffer.from(expected, 'utf8');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
}

function getSupabaseClient() {
    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !serviceRoleKey) return null;
    return createClient(supabaseUrl, serviceRoleKey, {
        auth: { autoRefreshToken: false, persistSession: false }
    });
}

function sanitizeFileName(filename) {
    const base = String(filename || 'media').replace(/[^a-zA-Z0-9._-]/g, '-');
    return base.slice(0, 80) || 'media';
}

async function ensureMediaBucket(supabase) {
    const { data: buckets, error } = await supabase.storage.listBuckets();
    if (error) return;
    if (!buckets.some((bucket) => bucket.id === MEDIA_BUCKET)) {
        await supabase.storage.createBucket(MEDIA_BUCKET, { public: true });
    }
}

module.exports = async function handler(req, res) {
    const supabase = getSupabaseClient();

    if (req.method === 'GET') {
        if (!supabase) {
            return sendJson(res, 503, { error: 'Supabase is not configured.' });
        }
        const { data, error } = await supabase
            .from('portfolio_state')
            .select('content, updated_at')
            .eq('id', STATE_ID)
            .maybeSingle();

        if (error) {
            console.error('Supabase fetch failed:', error);
            return sendJson(res, 500, { error: 'Gagal memuat data portofolio.' });
        }
        return sendJson(res, 200, { content: data ? data.content : null, updatedAt: data ? data.updated_at : null });
    }

    if (req.method !== 'POST') {
        res.setHeader('Allow', 'GET, POST');
        return sendJson(res, 405, { error: 'Method not allowed.' });
    }

    const body = req.body || {};
    const action = body.action;

    if (!isPinValid(body.pin)) {
        return sendJson(res, 401, { error: 'PIN salah.' });
    }

    if (action === 'verify-pin') {
        return sendJson(res, 200, { ok: true });
    }

    if (!supabase) {
        return sendJson(res, 503, { error: 'Supabase is not configured.' });
    }

    if (action === 'save') {
        if (!body.content || typeof body.content !== 'object' || Array.isArray(body.content)) {
            return sendJson(res, 400, { error: 'Format konten tidak valid.' });
        }
        const { error } = await supabase
            .from('portfolio_state')
            .upsert({
                id: STATE_ID,
                content: body.content,
                updated_at: new Date().toISOString()
            });
        if (error) {
            console.error('Supabase save failed:', error);
            return sendJson(res, 500, { error: 'Gagal menyimpan data ke Supabase.' });
        }
        return sendJson(res, 200, { ok: true });
    }

    if (action === 'create-upload-url') {
        const folder = body.folder === 'colorgrade' ? 'colorgrade' : body.folder === 'site' ? 'site' : 'projects';
        const safeName = sanitizeFileName(body.filename);
        const objectPath = `${folder}/${Date.now()}-${crypto.randomBytes(4).toString('hex')}-${safeName}`;

        await ensureMediaBucket(supabase);
        const { data, error } = await supabase.storage
            .from(MEDIA_BUCKET)
            .createSignedUploadUrl(objectPath);

        if (error || !data) {
            console.error('Signed upload URL creation failed:', error);
            return sendJson(res, 500, { error: 'Gagal membuat URL upload media.' });
        }

        const { data: publicData } = supabase.storage
            .from(MEDIA_BUCKET)
            .getPublicUrl(objectPath);

        return sendJson(res, 200, {
            signedUrl: data.signedUrl,
            token: data.token,
            path: objectPath,
            publicUrl: publicData ? publicData.publicUrl : ''
        });
    }

    return sendJson(res, 400, { error: 'Aksi tidak dikenali.' });
};
