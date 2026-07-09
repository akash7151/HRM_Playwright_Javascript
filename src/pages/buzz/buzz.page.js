const { BasePage } = require('../base.page');
const { Routes } = require('../../constants/routes.constants');

class BuzzPage extends BasePage {
  constructor(page) {
    super(page);
    this.postInput = page.locator('.oxd-buzz-post-input');
    this.postButton = page.getByRole('button', { name: 'Post' });
    this.sharePhotosButton = page.getByRole('button', { name: 'Share Photos' });
  }

  async open() {
    await this.navigate(Routes.BUZZ);
  }

  async createPost(content) {
    await this.postInput.fill(content);
    await this.postButton.click();
  }

  async likePost(content) {
    const post = this.page.locator('.orangehrm-buzz-post').filter({ hasText: content });
    await post.locator('.orangehrm-buzz-post-action-like').click();
  }

  async commentOnPost(content, comment) {
    const post = this.page.locator('.orangehrm-buzz-post').filter({ hasText: content });
    await post.locator('.orangehrm-buzz-post-comment').click();
    await this.page.locator('.oxd-buzz-comment-input').fill(comment);
    await this.page.getByRole('button', { name: 'Comment' }).click();
  }

  async deletePost(content) {
    const post = this.page.locator('.orangehrm-buzz-post').filter({ hasText: content });
    await post.locator('.orangehrm-buzz-post-action-delete').click();
    await this.confirmDialog();
  }

  async uploadImage(filePath) {
    await this.sharePhotosButton.click();
    await this.page.locator('input[type="file"]').setInputFiles(filePath);
    await this.postButton.click();
  }
}

module.exports = { BuzzPage };
