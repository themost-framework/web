const {HttpApplication} = require('../index');
const path = require('path');
describe('HttpApplication', () => {
   it('should create instance', () => {
      let executionPath = path.resolve(__dirname, 'app1');
      const app = new HttpApplication(executionPath);
      expect(app).toBeTruthy();
      expect(app.getExecutionPath()).toBe(executionPath);
   });
   it('should use encryption strategy', async () => {
      let executionPath = path.resolve(__dirname, 'app1');
      const app = new HttpApplication(executionPath);
      const encrypted = app.getEncryptionStrategy().encrypt('Hello World');
      expect(encrypted).toBeTruthy();
      const decrypted = app.getEncryptionStrategy().decrypt(encrypted);
      expect(decrypted).toBe('Hello World');
   });
});
