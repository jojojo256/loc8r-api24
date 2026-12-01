import express from 'express';
import { expressjwt as jwt } from 'express-jwt';
import {
  locationsListByDistance,
  locationsCreate,
  locationsReadOne,
  locationsUpdateOne,
  locationsDeleteOne
} from '../controllers/locations.js';
import {
  reviewsReadOne,
  reviewsCreate,
  reviewsUpdateOne,
  reviewsDeleteOne
} from '../controllers/reviews.js';
import {
  register,
  login
} from '../controllers/authentication.js';

const router = express.Router();

const auth = jwt({
  secret: process.env.JWT_SECRET,
  algorithms: ['HS256'],
  userProperty: 'req.auth'
});

router
  .route('/locations')
  .get(locationsListByDistance)
  .post(locationsCreate);

router
  .route('/locations/:locationid')
  .get(locationsReadOne)
  .put(locationsUpdateOne)
  .delete(locationsDeleteOne);

router
  .route('/locations/:locationid/reviews')
  .post(auth, reviewsCreate);

router
  .route('/locations/:locationid/reviews/:reviewid')
  .get(reviewsReadOne)
  .put(auth, reviewsUpdateOne)
  .delete(auth, reviewsDeleteOne);

router.post('/register', register);
router.post('/login', login);

export default router;