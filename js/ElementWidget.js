import UIComponent from './UIComponent.js';
import RecipeAPI from './RecipeAPI.js';

export default class ElementWidget extends UIComponent {
    constructor(config) {
        super(config);
        this.discoveredElements = config.discoveredElements || ['огонь', 'вода', 'воздух', 'земля'];
        this.onElementSelect = config.onElementSelect || null;
    }

    setDiscoveredElements(elements) {
        this.discoveredElements = elements;
        this.refresh();
    }

    refresh() {
        if (this.element) {
            const content = this.element.querySelector('.widget-content');
            content.innerHTML = this.renderContent();
            this.attachDragListeners();
        }
    }

    getHint(element) {
        const hints = {
            'огонь': '🔥 Базовая стихия. Получается из трения или молнии',
            'вода': '💧 Базовая стихия. Источник жизни',
            'воздух': '💨 Базовая стихия. Невидим, но везде',
            'земля': '🌍 Базовая стихия. Основа всего',
            'энергия': '⚡ Воздух + Огонь',
            'пыль': '🏜️ Земля + Воздух',
            'пар': '💨 Вода + Огонь',
            'грязь': '🟤 Земля + Вода',
            'лава': '🌋 Земля + Огонь',
            'дождь': '🌧️ Воздух + Вода',
            'камень': '🪨 Лава + Воздух',
            'металл': '⛓️ Камень + Огонь',
            'растение': '🌱 Дождь + Земля',
            'глина': '🏺 Пыль + Вода',
            'керамика': '🍶 Глина + Огонь',
            'инструмент': '🔧 Металл + Камень',
            'трава': '🌿 Инструмент + Растение',
            'дым': '💨 Трава + Огонь',
            'облако': '☁️ Дым + Воздух',
            'молния': '⚡ Облако + Энергия',
            'кислород': '🫧 Молния + Вода',
            'свет': '✨ Кислород + Огонь',
            'паровой двигатель': '🏭 Пар + Энергия',
            'кирпич': '🧱 Грязь + Огонь',
            'дерево': '🌳 Земля + Семена',
            'древесина': '🪵 Дерево + Инструмент',
            'уголь': '⬛ Древесина + Огонь',
            'механизм': '⚙️ Металл + Инструмент',
            'паровая машина': '🚂 Механизм + Пар',
            'болото': '🟫 Вода + Земля',
            'жизнь': '✨ Болото + Энергия',
            'животное': '🐾 Жизнь + Земля',
            'птица': '🐦 Животное + Воздух',
            'самолет': '✈️ Птица + Металл',
            'яйцо': '🥚 Жизнь + Камень',
            'динозавр': '🦖 Яйцо + Земля',
            'дракон': '🐉 Динозавр + Огонь',
            'клещ': '🕷️ Пыль + Жизнь',
            'болезнь': '🤒 Клещ + Животное',
            'человек': '👤 Жизнь + Инструмент',
            'труп': '💀 Человек + Болезнь',
            'семена': '🌱 Растение + Растение'
        };
        return hints[element] || '🧪 Попробуй разные комбинации';
    }

    renderContent() {
        const allElements = RecipeAPI.getAllElements();
        
        let html = '<div class="elements-grid">';
        
        allElements.forEach(element => {
            const isDiscovered = this.discoveredElements.includes(element);
            const elementClass = isDiscovered ? 'element-item discovered' : 'element-item';
            
            html += `
                <div class="${elementClass}" 
                     draggable="${isDiscovered}"
                     data-element="${element}"
                     title="${isDiscovered ? this.getHint(element) : '🔒 Еще не открыт. Найди способ создать этот элемент!'}">
                    ${element} ${isDiscovered ? '' : '🔒'}
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }

    attachDragListeners() {
        const elements = this.element.querySelectorAll('.element-item.discovered');
        elements.forEach(el => {
            el.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', el.dataset.element);
                e.dataTransfer.effectAllowed = 'copy';
            });
        });
    }

    render() {
        const wrapper = document.createElement('div');
        wrapper.className = 'widget';
        wrapper.id = this.id;

        const header = this.createHeader(true);
        wrapper.appendChild(header);

        const content = document.createElement('div');
        content.className = 'widget-content';
        content.innerHTML = this.renderContent();
        wrapper.appendChild(content);

        this.element = wrapper;
        
        this.attachDragListeners();

        return wrapper;
    }
}