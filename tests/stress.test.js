import { sleep, check } from 'k6';
import { BASE_URL, thresholds } from '../config/config.js';
import { getProducts } from '../services/api.js';

export const options = {
  scenarios: {
    stress_test: {
      executor: 'ramping-vus',
      stages: [
        { duration: '20s', target: 50 },
        { duration: '40s', target: 50 },
        { duration: '20s', target: 0 },
      ],
    },
  },
  thresholds,
};

export default function () {
  let res = getProducts(BASE_URL);

  check(res, {
    'GET 200': (r) => r.status === 200,
  });

  sleep(1);
}