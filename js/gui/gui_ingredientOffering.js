/**
 * Ingredient offering display manager
 * Responsibilities:
 * - Display available ingredients
 * - Handle ingredient selection
 * - Manage ingredient animations
 */
export class IngredientOffering {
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
        <svg class="shuffle-icon" viewBox="0 0 24 24">
          <path d="M16 17.01V10h-2v7.01h-3L15 21l4-3.99h-3zM9 3L5 6.99h3V14h2V6.99h3L9 3z"/>
        </svg>
        Shuffle
      </button>
    `;

    this.attachEventListeners();
  }

  attachEventListeners() {
    this.container.addEventListener('click', e => {
      const slot = e.target.closest('.ingredient-slot');
      if (slot) {
        const index = parseInt(slot.dataset.slot);
        this.handleIngredientSelect(index);
      }

      if (e.target.closest('.shuffle-button')) {
        this.handleShuffle();
      }
    });

    // Preview hover effects
    this.container.addEventListener('mouseover', e => {
      const slot = e.target.closest('.ingredient-slot');
      if (slot) {
        const index = parseInt(slot.dataset.slot);
        this.handleIngredientHover(index);
      }
    });

    this.container.addEventListener('mouseout', e => {
      if (e.target.closest('.ingredient-slot')) {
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
      
      this.updateSlot(preview, info, ingredient);
      slot.className = `ingredient-slot ${ingredient.type}`;
    });
  }

  updateSlot(preview, info, ingredient) {
    switch(ingredient.type) {
      case 'essence':
        preview.style.backgroundColor = 
          `hsl(${ingredient.color.h}, ${ingredient.color.s}%, ${ingredient.color.l}%)`;
        info.innerHTML = `
          <div>${ingredient.volume}mL</div>
          <div>H:${Math.round(ingredient.color.h)} 
               S:${Math.round(ingredient.color.s)} 
               L:${Math.round(ingredient.color.l)}</div>
        `;
        break;
      
      case 'artifact':
        preview.innerHTML = this.getArtifactSvg(ingredient);
        info.innerHTML = `
          <div>${ingredient.name}</div>
          <div>${ingredient.description}</div>
        `;
        break;
      
      case 'spectralInfusion':
        preview.style.background = 
          'linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.3))';
        info.innerHTML = `
          <div>${ingredient.name}</div>
          <div>${ingredient.effectDescription}</div>
        `;
        break;
    }
  }

  getArtifactSvg(artifact) {
    // Return SVG icon based on artifact type
    const icons = {
      chameleon: `<svg viewBox="0 0 24 24">
        <path d="M12 3A9 9 0 0 0 3 12a9 9 0 0 0 9 9 9 9 0 0 0 9-9 9 9 0 0 0-9-9"/>
      </svg>`,
      amplifier: `<svg viewBox="0 0 24 24">
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.8-1-3.3-2.5-4v8c1.5-.7 2.5-2.2 2.5-4"/>
      </svg>`,
      // Add more artifact icons...
    };
    return icons[artifact.id] || '';
  }

  handleIngredientSelect(index) {
    this.gameEngine.handleIngredientSelection(index);
  }

  handleShuffle() {
    this.gameEngine.handleShuffle();
  }

  handleIngredientHover(index) {
    this.gameEngine.previewIngredient(index);
  }

  handleIngredientHoverEnd() {
    this.gameEngine.clearPreview();
  }
}