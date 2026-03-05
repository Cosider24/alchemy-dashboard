export default class UIComponent {
    constructor(config) {
        this.id = config.id || 'widget-' + Math.random().toString(36).substr(2, 9);
        this.title = config.title || 'Виджет';
        this.element = null;
    }

    render() {
        throw new Error('Метод render() должен быть реализован в дочернем классе');
    }

    destroy() {
        if (this.element) {
            const oldElement = this.element;
            oldElement.remove();
            this.element = null;
        }
    }

    minimize() {
        if (this.element) {
            this.element.classList.toggle('minimized');
        }
    }

    close() {
        this.destroy();
    }

    createHeader(controls = true) {
        const header = document.createElement('div');
        header.className = 'widget-header';
        
        const title = document.createElement('h3');
        title.textContent = this.title;
        
        header.appendChild(title);
        
        if (controls) {
            const controlsDiv = document.createElement('div');
            controlsDiv.className = 'widget-controls';
            
            const minimizeBtn = document.createElement('button');
            minimizeBtn.innerHTML = '−';
            minimizeBtn.addEventListener('click', () => this.minimize());
            
            const closeBtn = document.createElement('button');
            closeBtn.innerHTML = '×';
            closeBtn.addEventListener('click', () => this.close());
            
            controlsDiv.appendChild(minimizeBtn);
            controlsDiv.appendChild(closeBtn);
            header.appendChild(controlsDiv);
        }
        
        return header;
    }
}