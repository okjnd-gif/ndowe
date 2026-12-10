const { createClient } = require('@supabase/supabase-js');

const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_SERVICE_LENGTH = 120;
const MAX_MESSAGE_LENGTH = 5000;

function sendJson(res, statusCode, payload) {
    res.status(statusCode).json(payload);
}

function cleanText(value, maxLength) {
    return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return sendJson(res, 405, { error: 'Method not allowed.' });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !serviceRoleKey) {
        return sendJson(res, 500, { error: 'Supabase environment variables are not configured.' });
    }

    const body = req.body || {};
    const name = cleanText(body.name, MAX_NAME_LENGTH);
    const email = cleanText(body.email, MAX_EMAIL_LENGTH).toLowerCase();
    const serviceType = cleanText(body.serviceType, MAX_SERVICE_LENGTH);
    const message = cleanText(body.message, MAX_MESSAGE_LENGTH);

    if (!name || !email || !serviceType || !message || !isValidEmail(email)) {
        return sendJson(res, 400, { error: 'Data formulir belum lengkap atau email tidak valid.' });
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
        auth: { autoRefreshToken: false, persistSession: false }
    });

    const { error } = await supabase.from('contact_messages').insert({
        name,
        email,
        service_type: serviceType,
        message
    });

    if (error) {
        console.error('Supabase insert failed:', error);
        return sendJson(res, 500, { error: 'Pesan gagal disimpan ke Supabase.' });
    }

    return sendJson(res, 201, { message: `Terima kasih ${name}! Pesan berhasil dikirim.` });
};
