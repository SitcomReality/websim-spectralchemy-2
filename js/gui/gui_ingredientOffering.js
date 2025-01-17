/**
 * Ingredient offering display manager
 * Responsibilities:
 * - Display available ingredients
 * - Handle ingredient selection
 * - Manage ingredient animations
 */
export class IngredientOfferingDisplay {
  constructor(container, gameEngine) {
    this.container = container;
    this.gameEngine = gameEngine;
    this.selectedIndex = -1;
    this.initializeDisplay();
  }

  initializeDisplay() {
    this.container.innerHTML = `
      <div class="ingredient-slots">
        ${Array(6).fill(0).map((_, i) => `
          <div class="ingredient-slot" data-slot="${i}">
            <div class="ingredient-preview"></div>
            <div class="ingredient-info"></div>
          </div>
        `).join('')}
      </div>
      <button class="shuffle-button">
        <svg viewBox="0 0 24 24" class="shuffle-icon">
          <path d="M17 17H8.4l1.4-1.4L8.4 14l-4 4 4 4 1.4-1.4L8.4 19H17v-2zm0-12v2H8.4l1.4-1.4L8.4 4l-4 4 4 4 1.4-1.4L8.4 9H17z"/>
        </svg>
        Shuffle
      </button>
    `;

    this.initializeEventListeners();
  }

  initializeEventListeners() {
    this.container.addEventListener('click', (e) => {
      const slot = e.target.closest('.ingredient-slot');
      if (slot) {
        const index = parseInt(slot.dataset.slot);
        this.handleIngredientSelect(index);
      }

      if (e.target.closest('.shuffle-button')) {
        this.handleShuffle();
      }
    });

    this.container.addEventListener('mouseover', (e) => {
      const slot = e.target.closest('.ingredient-slot');
      if (slot) {
        const index = parseInt(slot.dataset.slot);
        this.handleIngredientHover(index);
      }
    });

    this.container.addEventListener('mouseout', (e) => {
      const slot = e.target.closest('.ingredient-slot');
      if (slot) {
        this.handleIngredientHoverEnd();
      }
    });
  }

  update(ingredients) {
    const slots = this.container.querySelectorAll('.ingredient-slot');
    ingredients.forEach((ingredient, i) => {
      const slot = slots[i];
      const preview = slot.querySelector('.ingredient-preview');
      const info = slot.querySelector('.ingredient-info');
      
      preview.style.backgroundColor = this.getIngredientColor(ingredient);
      info.innerHTML = this.getIngredientInfo(ingredient);
      
      // Update classes based on ingredient type
      slot.className = `ingredient-slot ${ingredient.type}`;
    });
  }

  getIngredientColor(ingredient) {
    if (ingredient.type === 'essence') {
      return `hsl(${ingredient.color.h}, ${ingredient.color.s}%, ${ingredient.color.l}%)`;
    }
    return '#888'; // Default for artifacts/infusions
  }

  getIngredientInfo(ingredient) {
    switch (ingredient.type) {
      case 'essence':
        return `
          <div class="ingredient-volume">${ingredient.volume}mL</div>
          <div class="ingredient-hsl">
            H:${Math.round(ingredient.color.h)}
            S:${Math.round(ingredient.color.s)}
            L:${Math.round(ingredient.color.l)}
          </div>
        `;
      case 'artifact':
        return `
          <div class="ingredient-name">${ingredient.name}</div>
          <div class="ingredient-description">${ingredient.description}</div>
        `;
      case 'spectralInfusion':
        return `
          <div class="ingredient-name">${ingredient.name}</div>
          <div class="ingredient-effect">${ingredient.effectDescription}</div>
        `;
    }
  }

  handleIngredientSelect(index) {
    this.gameEngine.handleIngredientSelection(index);
  }

  handleShuffle() {
    this.gameEngine.handleShuffle();
  }

  handleIngredientHover(index) {
    // Trigger preview in flask
    this.gameEngine.previewIngredient(index);
  }

  handleIngredientHoverEnd() {
    // Clear preview
    this.gameEngine.clearPreview();
  }
}