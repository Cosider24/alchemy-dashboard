
import UIComponent from './UIComponent.js';
import Notification from './Notification.js';

export default class FactsWidget extends UIComponent {
    constructor(config) {
        super(config);
        this.fact = "Загрузка...";
    }

    async fetchFact() {
        try {

            const response = await fetch('https://uselessfacts.jsph.pl/api/v2/facts/random?language=en');
            const data = await response.json();
            

            let factText = data.text;
            

            factText = factText
                .replace(/scientist/g, 'алхимик')
                .replace(/science/g, 'алхимия')
                .replace(/experiment/g, 'эксперимент');
            
            this.fact = factText;
            
            const factElement = this.element?.querySelector('.fact-text');
            if (factElement) {
                factElement.textContent = this.fact;
            }
        } catch (error) {
            console.error('Ошибка загрузки факта:', error);
            this.fact = "Не удалось загрузить факт. Но алхимия всё равно работает!";
            const factElement = this.element?.querySelector('.fact-text');
            if (factElement) {
                factElement.textContent = this.fact;
            }
        }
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
            <div style="text-align: center; padding: 10px;">
                <h4 style="margin-bottom: 15px; color: #efd7b1;">📜 Алхимический факт</h4>
                <div class="fact-text" style="
                    font-style: italic; 
                    margin-bottom: 20px; 
                    min-height: 80px;
                    padding: 15px;
                    background: #2a1e0f;
                    border-radius: 10px;
                    border-left: 4px solid #b88a4b;
                    font-size: 1.1em;
                    line-height: 1.5;
                    text-align: left;
                ">
                    Загрузка интересного факта...
                </div>
                <button class="alchemy-btn small" id="newFactBtn" style="
                    background: #5f4a2e;
                    border: 2px solid #b88a4b;
                    color: #efd7b1;
                    padding: 8px 16px;
                    border-radius: 20px;
                    cursor: pointer;
                    font-size: 0.9em;
                    transition: all 0.3s;
                ">✨ Новый факт</button>
                <p style="font-size: 0.7em; margin-top: 15px; color: #b99b6b; border-top: 1px dashed #7a5c3a; padding-top: 10px;">
                    * Факты с Useless Facts API
                </p>
            </div>
        `;

        wrapper.appendChild(content);
        this.element = wrapper;

        // Загружаем первый факт
        setTimeout(() => this.fetchFact(), 100);

        // Кнопка для нового факта
        wrapper.querySelector('#newFactBtn').addEventListener('click', () => {
            this.fetchFact();
            Notification.info('🔮 Ищем новый факт...');
        });

        return wrapper;
    }
}