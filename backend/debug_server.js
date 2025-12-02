const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '.env') });

try {
    const productRoutes = require('./routes/productRoutes');
    console.log('productRoutes:', typeof productRoutes);
} catch (e) { console.error('productRoutes error:', e.message); }

try {
    const categoryRoutes = require('./routes/categoryRoutes');
    console.log('categoryRoutes:', typeof categoryRoutes);
} catch (e) { console.error('categoryRoutes error:', e.message); }

try {
    const authRoutes = require('./routes/authRoutes');
    console.log('authRoutes:', typeof authRoutes);
} catch (e) { console.error('authRoutes error:', e.message); }

try {
    const heroRoutes = require('./routes/heroRoutes');
    console.log('heroRoutes:', typeof heroRoutes);
} catch (e) { console.error('heroRoutes error:', e.message); }

try {
    const aboutRoutes = require('./routes/aboutRoutes');
    console.log('aboutRoutes:', typeof aboutRoutes);
} catch (e) { console.error('aboutRoutes error:', e.message); }

try {
    const settingsRoutes = require('./routes/settingsRoutes');
    console.log('settingsRoutes:', typeof settingsRoutes);
} catch (e) { console.error('settingsRoutes error:', e.message); }

try {
    const uploadRoutes = require('./routes/uploadRoutes');
    console.log('uploadRoutes:', typeof uploadRoutes);
} catch (e) { console.error('uploadRoutes error:', e.message); }

try {
    const orderRoutes = require('./routes/orderRoutes');
    console.log('orderRoutes:', typeof orderRoutes);
} catch (e) { console.error('orderRoutes error:', e.message); }

try {
    const quoteRoutes = require('./routes/quoteRoutes');
    console.log('quoteRoutes:', typeof quoteRoutes);
} catch (e) { console.error('quoteRoutes error:', e.message); }
