import { UserManager } from './models/UserManager.js';
import { UIManager } from './ui/UIManager.js';
import { Toast } from './ui/Toast.js';
import { api } from './services/api.js';

async function main() {
  try {
    const userManager = new UserManager();
    const uiManager = new UIManager(userManager);

    // Try to load data from data.json
    try {
      const initialData = await api.get('./data.json');
      await userManager.loadInitialData(initialData);
    } catch (error) {
      // If data.json doesn't exist or fails, use fallback data
      console.warn('Could not load data.json, using fallback data');
      const fallbackData = {
        users: [
          { id: 1, name: "Alice Johnson", email: "alice@example.com", age: 28 },
          { id: 2, name: "Bob Smith", email: "bob@example.com", age: 35 }
        ]
      };
      await userManager.loadInitialData(fallbackData);
    }

    uiManager.render();
    Toast.info('Application loaded successfully');
  } catch (error) {
    Toast.error('Failed to initialize application');
    console.error(error);
  }
}

// Start the application when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', main);
} else {
  main();
}