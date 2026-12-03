// Sanitises user input to stop script injection
module.exports = (s) => String(s).replace(/[<>]/g, '');
