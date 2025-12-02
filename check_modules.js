try { require('express'); console.log('express ok'); } catch (e) { console.log('express failed'); }
try { require('dotenv'); console.log('dotenv ok'); } catch (e) { console.log('dotenv failed'); }
try { require('cors'); console.log('cors ok'); } catch (e) { console.log('cors failed'); }
try { require('./backend/config/db'); console.log('db ok'); } catch (e) { console.log('db failed: ' + e.message); }
try { require('./backend/middleware/errorMiddleware'); console.log('errorMiddleware ok'); } catch (e) { console.log('errorMiddleware failed: ' + e.message); }
try { require('./backend/routes/productRoutes'); console.log('productRoutes ok'); } catch (e) { console.log('productRoutes failed: ' + e.message); }
try { require('./backend/routes/uploadRoutes'); console.log('uploadRoutes ok'); } catch (e) { console.log('uploadRoutes failed: ' + e.message); }
