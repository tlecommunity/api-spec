import SwaggerUI from 'swagger-ui';
import { spec } from './src/spec';
import 'swagger-ui/dist/swagger-ui.css';

document.addEventListener('DOMContentLoaded', () => {
  SwaggerUI({
    dom_id: '#main',
    spec,
  });
});
