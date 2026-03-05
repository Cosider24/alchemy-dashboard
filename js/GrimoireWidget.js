import UIComponent from './UIComponent.js';
import RecipeAPI from './RecipeAPI.js';

export default class GrimoireWidget extends UIComponent {
    constructor(config) {
        super(config);
        this.discoveredElements = config.discoveredElements || ['огонь', 'вода', 'воздух', 'земля'];
        this.discoveredRecipes = [];
    }

    updateRecipes(elements) {
        this.discoveredElements = elements;
        this.discoveredRecipes = [];
        

        const allRecipes = RecipeAPI.recipes;
        
        for (const [combo, result] of Object.entries(allRecipes)) {

            const [el1, el2] = combo.split('+');
            
            if (this.discoveredElements.includes(el1) && 
                this.discoveredElements.includes(el2) && 
                this.discoveredElements.includes(result)) {
                
                this.discoveredRecipes.push({
                    el1,
                    el2,
                    result
                });
            }
        }
        
        this.refresh();
    }

    refresh() {
        if (this.element) {
            const list = this.element.querySelector('.grimoire-list');
            if (list) {
                list.innerHTML = this.renderRecipes();
            }
            const progressDiv = this.element.querySelector('.progress-stats');
            if (progressDiv) {
                progressDiv.innerHTML = this.renderProgress();
            }
        }
    }

    renderProgress() {
        const total = RecipeAPI.getAllElements().length;
        const discovered = this.discoveredElements.length;
        const percent = Math.round((discovered / total) * 100);
        
        return `
            <div style="text-align: center; margin-bottom: 15px; padding: 10px; background: #2a1e0f; border-radius: 10px; border: 1px solid #b88a4b;">
                <div style="font-size: 1.1em; margin-bottom: 5px;">📊 Прогресс: ${discovered}/${total}</div>
                <div style="width: 100%; height: 15px; background: #1a130b; border-radius: 10px; overflow: hidden;">
                    <div style="width: ${percent}%; height: 100%; background: #b88a4b; transition: width 0.3s;"></div>
                </div>
                <div style="font-size: 0.9em; margin-top: 5px; color: #b99b6b;">${percent}%</div>
            </div>
        `;
    }

    renderRecipes() {
        if (this.discoveredRecipes.length === 0) {
            return '<p style="text-align: center; padding: 20px;">📖 Пока нет открытых рецептов... Смешивай элементы в котле!</p>';
        }

        return this.discoveredRecipes.map(recipe => `
            <div class="recipe-item">
                <span class="recipe-formula">${recipe.el1} + ${recipe.el2}</span>
                <span class="recipe-result">→ ${recipe.result}</span>
            </div>
        `).join('');
    }

    render() {
        const wrapper = document.createElement('div');
        wrapper.className = 'widget';
        wrapper.id = this.id;


        const header = this.createHeader(true);
        wrapper.appendChild(header);

        const content = document.createElement('div');
        content.className = 'widget-content';
        content.innerHTML = `
            <div class="grimoire">
                <div class="progress-stats">
                    ${this.renderProgress()}
                </div>
                <p style="text-align: center; margin-bottom: 10px; font-style: italic;">📜 Открытые рецепты:</p>
                <div class="grimoire-list">
                    ${this.renderRecipes()}
                </div>
            </div>
        `;

        wrapper.appendChild(content);
        this.element = wrapper;
        
        return wrapper;
    }
}