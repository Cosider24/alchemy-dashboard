import Dashboard from './js/Dashboard.js';
import Notification from './js/Notification.js';

console.log('🚀 main.js загружен');

let dashboard = null;

document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 DOM загружен');

    const container = document.getElementById('dashboard');
    console.log('📦 Контейнер dashboard:', container);
    
    if (container) {
        try {

            dashboard = new Dashboard('dashboard');
            console.log('✅ Дашборд создан');
            
            window.dashboard = dashboard;

            setupWidgetButtons();
            
        } catch (error) {
            console.error('❌ Ошибка создания дашборда:', error);
        }
    } else {
        console.error('❌ Нет элемента с id="dashboard"');
    }
});

function setupWidgetButtons() {

    const addElementBtn = document.getElementById('addElementBtn');
    if (addElementBtn) {
        addElementBtn.addEventListener('click', () => {
            if (dashboard) {
                dashboard.addWidget('element');
                Notification.success('🧪 Виджет с элементами добавлен');
            }
        });
    }

    const addCauldronBtn = document.getElementById('addCauldronBtn');
    if (addCauldronBtn) {
        addCauldronBtn.addEventListener('click', () => {
            if (dashboard) {
                dashboard.addWidget('cauldron');
                Notification.success('⚗️ Котел добавлен');
            }
        });
    }

    const addGrimoireBtn = document.getElementById('addGrimoireBtn');
    if (addGrimoireBtn) {
        addGrimoireBtn.addEventListener('click', () => {
            if (dashboard) {
                dashboard.addWidget('grimoire');
                Notification.success('📖 Гримуар добавлен');
            }
        });
    }

    const addFactsBtn = document.getElementById('addFactsBtn');
    if (addFactsBtn) {
        addFactsBtn.addEventListener('click', () => {
            if (dashboard) {
                dashboard.addWidget('facts');
                Notification.success('📜 Виджет с фактами добавлен');
            }
        });
    }


    const addGoldBtn = document.getElementById('addGoldBtn');
    if (addGoldBtn) {
        addGoldBtn.addEventListener('click', () => {
            if (dashboard) {
                dashboard.addWidget('gold');
                Notification.success('💰 Философский камень добавлен');
            }
        });
    }

    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (dashboard) {
                if (confirm('Точно хочешь очистить лабораторию? Все открытые элементы будут потеряны!')) {
                    dashboard.reset();
                }
            }
        });
    }
}