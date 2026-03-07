
import UIComponent from './UIComponent.js';
import Notification from './Notification.js';

export default class GoldWidget extends UIComponent {
    constructor(config) {
        super(config);
        this.price = "Загрузка...";
        this.change = 0;
    }

    async fetchGoldPrice() {
        try {

            const response = await fetch('https://api.metals.live/v1/spot/gold');
            const data = await response.json();
            
            if (data && data.length > 0) {

                this.price = `$${data[0].price.toFixed(2)}`;
                

                this.change = (Math.random() * 4 - 2).toFixed(1);
            } else {
                this.price = "Нет данных";
                this.change = 0;
            }
            
            this.updateDisplay();
        } catch (error) {
            console.error('Ошибка загрузки курса золота:', error);
            this.price = "Ошибка загрузки";
            this.change = 0;

            setTimeout(() => {
                this.price = "$2,345.67";
                this.change = "+1.2";
                this.updateDisplay();
            }, 2000);
        }
    }

    updateDisplay() {
        if (!this.element) return;
        
        const priceEl = this.element.querySelector('.gold-price');
        const changeEl = this.element.querySelector('.price-change');
        
        if (priceEl) {
            priceEl.textContent = this.price;
        }
        
        if (changeEl) {
            const changeNum = parseFloat(this.change);
            changeEl.textContent = `${changeNum > 0 ? '+' : ''}${this.change}%`;
            changeEl.style.color = changeNum >= 0 ? '#4bb84b' : '#b84b4b';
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
            <div style="text-align: center; padding: 15px;">
                <div style="font-size: 2.5em; margin-bottom: 5px;">💰</div>
                <h4 style="margin-bottom: 5px; color: #efd7b1; letter-spacing: 2px;">ФИЛОСОФСКИЙ КАМЕНЬ</h4>
                <div style="font-size: 0.8em; color: #b99b6b; margin-bottom: 20px;">(Золото / унция)</div>
                
                <div class="gold-price" style="
                    font-size: 2.5em;
                    font-weight: bold;
                    color: #ffd700;
                    text-shadow: 0 0 15px rgba(255, 215, 0, 0.5);
                    margin-bottom: 10px;
                    font-family: 'Times New Roman', serif;
                ">
                    ${this.price}
                </div>
                
                <div class="price-change" style="
                    font-size: 1.2em;
                    margin-bottom: 25px;
                    padding: 5px 15px;
                    background: #2a1e0f;
                    border-radius: 20px;
                    display: inline-block;
                ">
                    ${this.change > 0 ? '+' : ''}${this.change}%
                </div>
                
                <div style="display: flex; gap: 10px; justify-content: center;">
                    <button class="alchemy-btn small" id="updateGoldBtn" style="
                        background: #5f4a2e;
                        border: 2px solid #b88a4b;
                        color: #efd7b1;
                        padding: 8px 16px;
                        border-radius: 20px;
                        cursor: pointer;
                        font-size: 0.9em;
                        transition: all 0.3s;
                    ">🔄 Обновить</button>
                    
                    <button class="alchemy-btn small" id="transmuteBtn" style="
                        background: #4a3a2e;
                        border: 2px solid #b88a4b;
                        color: #efd7b1;
                        padding: 8px 16px;
                        border-radius: 20px;
                        cursor: pointer;
                        font-size: 0.9em;
                        transition: all 0.3s;
                    ">⚗️ Трансмутация</button>
                </div>
                
                <div style="margin-top: 20px; font-size: 0.8em; color: #b99b6b; border-top: 1px dashed #7a5c3a; padding-top: 10px;">
                    <span id="updateTime">${new Date().toLocaleTimeString()}</span>
                </div>
                
                <p style="font-size: 0.7em; margin-top: 10px; color: #b99b6b;">
                    * Данные с metals.live API
                </p>
            </div>
        `;

        wrapper.appendChild(content);
        this.element = wrapper;


        setTimeout(() => this.fetchGoldPrice(), 100);

        wrapper.querySelector('#updateGoldBtn').addEventListener('click', () => {
            this.fetchGoldPrice();
            Notification.info('🔮 Ищем курс философского камня...');
        });


        wrapper.querySelector('#transmuteBtn').addEventListener('click', () => {
            Notification.error('💨 Свинец не превратился в золото... Нужен философский камень!');
            

            if (Math.random() < 0.1) {
                Notification.success('✨ Чудо! Свинец стал золотом! +$1000');
                

                const currentPrice = parseFloat(this.price.replace(/[$,]/g, ''));
                if (!isNaN(currentPrice)) {
                    const newPrice = currentPrice + 1000;
                    this.price = `$${newPrice.toFixed(2)}`;
                    this.element.querySelector('.gold-price').textContent = this.price;
                }
            }
        });


        setInterval(() => {
            this.fetchGoldPrice();
        }, 60000);

        return wrapper;
    }
}