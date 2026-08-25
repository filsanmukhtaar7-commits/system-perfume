import {Router} from 'express';import * as a from '../controllers/auth.js';import * as c from '../controllers/crud.js';import {protect,admin} from '../middleware/auth.js'; const r=Router();
r.post('/auth/register',a.register);r.post('/auth/login',a.login);r.get('/auth/me',protect,a.me);
r.route('/products').get(c.products).post(protect,admin,c.createProduct);r.route('/products/:id').get(c.product).put(protect,admin,c.updateProduct).delete(protect,admin,c.removeProduct);
r.post('/orders',protect,c.placeOrder);r.get('/orders/my-orders',protect,c.myOrders);r.get('/orders',protect,admin,c.orders);r.put('/orders/:id/status',protect,admin,c.status);r.get('/users',protect,admin,c.users);
for(const x of ['gallery','videos'])r.route('/'+x).get(c.list(x)).post(protect,admin,c.create(x));for(const x of ['gallery','videos'])r.route('/'+x+'/:id').put(protect,admin,c.update(x)).delete(protect,admin,c.remove(x));
r.post('/messages',c.sendMessage);r.get('/messages',protect,admin,c.messages);r.get('/reviews/:productId',c.reviews);r.post('/reviews',protect,c.createReview);r.get('/dashboard/stats',protect,admin,c.stats);export default r;
