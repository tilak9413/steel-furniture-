import express from 'express';
console.log('express loaded');
import dotenv from 'dotenv';
console.log('dotenv loaded');
import cors from 'cors';
console.log('cors loaded');
import path from 'path';
console.log('path loaded');
import { fileURLToPath } from 'url';
console.log('url loaded');

import connectDB from './backend/config/db.js';
console.log('db loaded');

import { errorHandler } from './backend/middleware/errorMiddleware.js';
console.log('errorMiddleware loaded');

import productRoutes from './backend/routes/productRoutes.js';
console.log('productRoutes loaded');

import uploadRoutes from './backend/routes/uploadRoutes.js';
console.log('uploadRoutes loaded');

console.log('All imports successful');
