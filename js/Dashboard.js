import ElementWidget from './ElementWidget.js';
import CauldronWidget from './CauldronWidget.js';
import GrimoireWidget from './GrimoireWidget.js';
import RecipeAPI from './RecipeAPI.js';
import Notification from './Notification.js'; 
import FactsWidget from './FactsWidget.js';
import GoldWidget from './GoldWidget.js';

export default class Dashboard {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.widgets = [];
        
        this.discoveredElements = this.loadProgress();
        
        this.initWidgets();
    }

    loadProgress() {
        const saved = localStorage.getItem('alchemyProgress');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length >= 4) {
                    return parsed;
                }
            } catch (e) {
                console.log('Не удалось загрузить сохранение');
            }
        }
        return [...RecipeAPI.getBaseElements()];
    }

    saveProgress() {
        localStorage.setItem('alchemyProgress', JSON.stringify(this.discoveredElements));
    }

    initWidgets() {
        this.container.innerHTML = '';
        this.widgets = [];

        const elementWidget = new ElementWidget({
            title: '🧪 Элементы',
            discoveredElements: this.discoveredElements,
            onElementSelect: (element) => {
                console.log('Выбран элемент:', element);
            }
        });
        
        const cauldronWidget = new CauldronWidget({
            title: '⚗️ Котел',
            discoveredElements: this.discoveredElements,
            onMix: (result, el1, el2) => {
                this.handleNewElement(result, el1, el2);
            }
        });
        
        const grimoireWidget = new GrimoireWidget({
            title: '📖 Гримуар',
            discoveredElements: this.discoveredElements
        });

        this.widgets.push(elementWidget, cauldronWidget, grimoireWidget);
        
        this.widgets.forEach(widget => {
            this.container.appendChild(widget.render());
        });

        this.updateProgress();
    }

    handleNewElement(newElement, el1, el2) {

        if (!this.discoveredElements.includes(newElement)) {

            this.discoveredElements.push(newElement);

            this.saveProgress();

            this.updateProgress();
            
            const elementWidget = this.widgets.find(w => w instanceof ElementWidget);
            if (elementWidget) {
                elementWidget.setDiscoveredElements(this.discoveredElements);
            }
            
            const cauldronWidget = this.widgets.find(w => w instanceof CauldronWidget);
            if (cauldronWidget) {
                cauldronWidget.updateDiscoveredElements(this.discoveredElements);
            }
            
            const grimoireWidget = this.widgets.find(w => w instanceof GrimoireWidget);
            if (grimoireWidget) {
                grimoireWidget.updateRecipes(this.discoveredElements);
            }

            Notification.success(`✨ Новый элемент открыт: ${newElement}!`);
        }
    }

    updateProgress() {
        const progressSpan = document.getElementById('progressCount');
        const totalSpan = document.getElementById('totalCount');
        
        if (progressSpan) {
            progressSpan.textContent = this.discoveredElements.length;
        }
        if (totalSpan) {
            totalSpan.textContent = RecipeAPI.getAllElements().length;
        }
    }

    reset() {
        if (confirm('Точно хочешь очистить лабораторию? Все открытые элементы будут потеряны!')) {
            this.discoveredElements = [...RecipeAPI.getBaseElements()];
            
            this.saveProgress();
            
            this.initWidgets();
            
            this.updateProgress();

            const cauldronWidget = this.widgets.find(w => w instanceof CauldronWidget);
            if (cauldronWidget) {
                cauldronWidget.clear();
            }
            Notification.info('🧹 Лаборатория очищена');
        }
    }


    addWidget(type) {
        let widget;
        const id = `widget-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
        
        switch(type) {
            case 'element':
                widget = new ElementWidget({
                    title: '🧪 Элементы',
                    id: id,
                    discoveredElements: this.discoveredElements
                });
                break;
                
            case 'cauldron':
                widget = new CauldronWidget({
                    title: '⚗️ Котел',
                    id: id,
                    discoveredElements: this.discoveredElements,
                    onMix: (result, el1, el2) => {
                        this.handleNewElement(result, el1, el2);
                    }
                });
                break;
                
            case 'grimoire':
                widget = new GrimoireWidget({
                    title: '📖 Гримуар',
                    id: id,
                    discoveredElements: this.discoveredElements
                });
                break;

            case 'facts':
                widget = new FactsWidget({
                    title: '📜 Шокирующие факты ',
                    id: id
                });
                break;
                
            case 'gold':
                widget = new GoldWidget({
                    title: '💰 Философский камень',
                    id: id
                });
                break;

            default:
                console.error('Неизвестный тип виджета:', type);
                return;
        }
        
        this.widgets.push(widget);

        const element = widget.render();
        this.container.appendChild(element);

        if (type === 'grimoire') {
            const grimoireWidget = this.widgets.find(w => w instanceof GrimoireWidget && w.id === id);
            if (grimoireWidget) {
                grimoireWidget.updateRecipes(this.discoveredElements);
            }
        }
        
        return widget;
    }
}

