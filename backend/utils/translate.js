const translate = require('@vitalets/google-translate-api');

exports.translateText = async (text, targetLang) => {
  try {
    const res = await translate(text, { to: targetLang });
    return res.text;
  } catch (err) {
    console.error('Translation Error:', err);
    return text; // fallback
  }
};
