import UIComponent from './UIComponent.js';
import RecipeAPI from './RecipeAPI.js';
import Notification from './Notification.js';

export default class CauldronWidget extends UIComponent {
    constructor(config) {
        super(config);
        this.ingredient1 = null;
        this.ingredient2 = null;
        this.onMix = config.onMix || null;
        this.discoveredElements = config.discoveredElements || [];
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
            <div class="cauldron">
                <div class="cauldron-content">
                    <div class="ingredients">
                        <div class="ingredient-slot" id="ingredient1">
                            ${this.ingredient1 || '🔮'}
                        </div>
                        <span class="plus-sign">+</span>
                        <div class="ingredient-slot" id="ingredient2">
                            ${this.ingredient2 || '🔮'}
                        </div>
                    </div>
                </div>
                <button class="mix-btn" ${!this.ingredient1 || !this.ingredient2 ? 'disabled' : ''}>
                    ⚡ Смешать ⚡
                </button>
                <div class="cauldron-hint">
                    Перетащи элементы в котел
                </div>
            </div>
        `;

        wrapper.appendChild(content);

        const slot1 = wrapper.querySelector('#ingredient1');
        const slot2 = wrapper.querySelector('#ingredient2');

        [slot1, slot2].forEach(slot => {
            slot.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'copy';
                slot.style.background = '#3a5f2e';
            });

            slot.addEventListener('dragleave', () => {
                slot.style.background = '';
            });

            slot.addEventListener('drop', (e) => {
                e.preventDefault();
                slot.style.background = '';
                
                const element = e.dataTransfer.getData('text/plain');
                if (!element) return;

                if (!this.discoveredElements.includes(element)) {
                    Notification.error('🔒 Этот элемент еще не открыт!');
                    return;
                }

                if (slot.id === 'ingredient1') {
                    this.ingredient1 = element;
                } else {
                    this.ingredient2 = element;
                }

                slot1.textContent = this.ingredient1 || '🔮';
                slot2.textContent = this.ingredient2 || '🔮';

                const mixBtn = wrapper.querySelector('.mix-btn');
                if (this.ingredient1 && this.ingredient2) {
                    mixBtn.disabled = false;
                }
            });
        });

        const mixBtn = wrapper.querySelector('.mix-btn');
        mixBtn.addEventListener('click', () => {
            if (!this.ingredient1 || !this.ingredient2) return;

            const result = RecipeAPI.checkRecipe(this.ingredient1, this.ingredient2);

            const cauldron = wrapper.querySelector('.cauldron-content');
            cauldron.classList.add('boiling');
            setTimeout(() => cauldron.classList.remove('boiling'), 500);

            if (result) {
                Notification.success(`🧪 Получено: ${result}!`);

                if (this.onMix) {
                    this.onMix(result, this.ingredient1, this.ingredient2);
                }

                this.ingredient1 = null;
                this.ingredient2 = null;
                slot1.textContent = '🔮';
                slot2.textContent = '🔮';
                mixBtn.disabled = true;
            } else {

                Notification.error('💨 Ничего не вышло... Попробуй другую комбинацию');

            }
        });

        this.element = wrapper;
        return wrapper;
    }

    updateDiscoveredElements(elements) {
        this.discoveredElements = elements;
    }

    clear() {
        this.ingredient1 = null;
        this.ingredient2 = null;
        
        if (this.element) {
            const slot1 = this.element.querySelector('#ingredient1');
            const slot2 = this.element.querySelector('#ingredient2');
            const mixBtn = this.element.querySelector('.mix-btn');
            
            slot1.textContent = '🔮';
            slot2.textContent = '🔮';
            mixBtn.disabled = true;
        }
    }
}