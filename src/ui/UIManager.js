import { Toast } from './Toast.js';
import { ValidationError } from '../utils/errors.js';

export class UIManager {
  #userManager;
  #tbody;
  #form;
  #nameInput;
  #emailInput;
  #ageInput;
  #userIdInput;
  #submitBtn;

  constructor(userManager) {
    this.#userManager = userManager;
    this.#tbody = document.querySelector('#users-table tbody');
    this.#form = document.getElementById('user-form');
    this.#nameInput = document.getElementById('name');
    this.#emailInput = document.getElementById('email');
    this.#ageInput = document.getElementById('age');
    this.#userIdInput = document.getElementById('user-id');
    this.#submitBtn = document.getElementById('submit-btn');

    this.#bindEvents();
  }

  #bindEvents() {
    this.#form.addEventListener('submit', (e) => this.#handleSubmit(e));
    this.#tbody.addEventListener('click', (e) => this.#handleTableClick(e));
  }

  async #handleSubmit(e) {
    e.preventDefault();

    const name = this.#nameInput.value.trim();
    const email = this.#emailInput.value.trim();
    const age = this.#ageInput.value;
    const userId = this.#userIdInput.value;

    try {
      if (userId) {
        await this.#userManager.updateUser(userId, { name, email, age: Number(age) });
        Toast.success('User updated successfully');
      } else {
        await this.#userManager.addUser({ name, email, age: Number(age) });
        Toast.success('User added successfully');
      }

      this.render();
      this.clearForm();
    } catch (error) {
      if (error instanceof ValidationError) {
        Toast.error(error.message);
      } else {
        Toast.error('An error occurred');
      }
    }
  }

  #handleTableClick(e) {
    const target = e.target;
    if (target.classList.contains('btn-edit')) {
      const id = target.dataset.id;
      this.editUser(id);
    } else if (target.classList.contains('btn-delete')) {
      const id = target.dataset.id;
      this.confirmDelete(id);
    }
  }

  editUser(id) {
    try {
      const user = this.#userManager.getUser(id);
      this.#userIdInput.value = user.id;
      this.#nameInput.value = user.name;
      this.#emailInput.value = user.email;
      this.#ageInput.value = user.age;
      this.#submitBtn.textContent = 'Update User';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      Toast.error(error.message);
    }
  }

  async confirmDelete(id) {
    if (!confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      await this.#userManager.deleteUser(id);
      this.render();
      Toast.success('User deleted successfully');
    } catch (error) {
      Toast.error(error.message);
    }
  }

  clearForm() {
    this.#userIdInput.value = '';
    this.#nameInput.value = '';
    this.#emailInput.value = '';
    this.#ageInput.value = '';
    this.#submitBtn.textContent = 'Add User';
  }

  render() {
    const users = this.#userManager.getAll();
    
    if (users.length === 0) {
      this.#tbody.innerHTML = `
        <tr>
          <td colspan="5" class="empty-state">
            No users found. Add your first user!
          </td>
        </tr>
      `;
      return;
    }

    this.#tbody.innerHTML = users.map(user => `
      <tr>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.age}</td>
        <td class="actions">
          <button class="btn-edit" data-id="${user.id}">Edit</button>
          <button class="btn-delete" data-id="${user.id}">Delete</button>
        </td>
      </tr>
    `).join('');
  }
}