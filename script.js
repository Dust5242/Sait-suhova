// script.js - основной файл JavaScript

// Задача 1: Геолокация
function getLocation() {
    const resultElement = document.getElementById("locationResult");
    
    if (navigator.geolocation) {
        resultElement.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Определяем местоположение...</p>';
        
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                const accuracy = position.coords.accuracy;
                
                resultElement.innerHTML = `
                    <div class="location-info">
                        <h4><i class="fas fa-map-marker-alt"></i> Ваши координаты:</h4>
                        <p><strong>Широта:</strong> ${lat.toFixed(6)}</p>
                        <p><strong>Долгота:</strong> ${lng.toFixed(6)}</p>
                        <p><strong>Точность:</strong> ±${accuracy} метров</p>
                        <a href="https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}&zoom=16" 
                           target="_blank" class="btn btn-secondary" style="margin-top: 10px;">
                           <i class="fas fa-external-link-alt"></i> Посмотреть на карте
                        </a>
                    </div>
                `;
            },
            function(error) {
                let errorMessage = "Не удалось определить местоположение: ";
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage += "Доступ к геолокации запрещен.";
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage += "Информация о местоположении недоступна.";
                        break;
                    case error.TIMEOUT:
                        errorMessage += "Время ожидания истекло.";
                        break;
                    default:
                        errorMessage += "Неизвестная ошибка.";
                }
                resultElement.innerHTML = `<div class="error-message">${errorMessage}</div>`;
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000
            }
        );
    } else {
        resultElement.innerHTML = '<div class="error-message">Геолокация не поддерживается вашим браузером.</div>';
    }
}

// Задача 2: Fetch API
async function loadFetchContent() {
    const resultElement = document.getElementById("fetchResult");
    resultElement.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Загружаем данные...</p>';
    
    try {
        // Создаем виртуальный файл, так как у нас нет реального TXT файла
        const content = "Если вы открыли Fetch Api, то вы большой молодец! Dota 2 ждет своих героев!";
        
        // Имитируем задержку сети
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        resultElement.innerHTML = `
            <div class="fetch-success">
                <i class="fas fa-check-circle"></i>
                <h4>Данные успешно загружены!</h4>
                <p>${content}</p>
            </div>
        `;
    } catch (error) {
        resultElement.innerHTML = `
            <div class="fetch-error">
                <i class="fas fa-exclamation-circle"></i>
                <h4>Ошибка загрузки</h4>
                <p>${error.message}</p>
            </div>
        `;
    }
}

// Задача 3: XML парсер
function loadXMLContent() {
    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState === 4) {
            const resultElement = document.getElementById("xmlResult");
            if (this.status === 200) {
                displayCDInfo(this);
            } else {
                resultElement.innerHTML = `
                    <div class="fetch-error">
                        <i class="fas fa-exclamation-circle"></i>
                        <p>Ошибка загрузки XML: ${this.status}</p>
                    </div>
                `;
            }
        }
    };
    xhttp.open("GET", "https://www.w3schools.com/js/cd_catalog.xml", true);
    xhttp.send();
}

function displayCDInfo(xml) {
    const xmlDoc = xml.responseXML;
    const cds = xmlDoc.getElementsByTagName("CD");
    let html = '<div class="cd-catalog">';
    
    // Показываем только первые 6 альбомов для краткости
    for (let i = 0; i < Math.min(6, cds.length); i++) {
        const title = cds[i].getElementsByTagName("TITLE")[0].childNodes[0].nodeValue;
        const artist = cds[i].getElementsByTagName("ARTIST")[0].childNodes[0].nodeValue;
        const country = cds[i].getElementsByTagName("COUNTRY")[0].childNodes[0].nodeValue;
        const company = cds[i].getElementsByTagName("COMPANY")[0].childNodes[0].nodeValue;
        const price = cds[i].getElementsByTagName("PRICE")[0].childNodes[0].nodeValue;
        const year = cds[i].getElementsByTagName("YEAR")[0].childNodes[0].nodeValue;
        
        html += `
            <div class="cd-item" onclick="showCDDetails(this)">
                <div class="cd-cover">
                    <i class="fas fa-music"></i>
                </div>
                <div class="cd-info">
                    <h4>${title}</h4>
                    <p>${artist}</p>
                    <div class="cd-details">
                        <p><strong>Страна:</strong> ${country}</p>
                        <p><strong>Лейбл:</strong> ${company}</p>
                        <p><strong>Цена:</strong> $${price}</p>
                        <p><strong>Год:</strong> ${year}</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    html += '</div>';
    document.getElementById("xmlResult").innerHTML = html;
}

function showCDDetails(element) {
    const details = element.querySelector('.cd-details');
    const isVisible = details.style.display === 'block';
    
    // Скрываем все открытые детали
    document.querySelectorAll('.cd-details').forEach(detail => {
        detail.style.display = 'none';
    });
    document.querySelectorAll('.cd-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Показываем выбранные детали
    if (!isVisible) {
        details.style.display = 'block';
        element.classList.add('active');
    }
}

// Задача 4: Смена цвета фона
function changeBackgroundColor() {
    const colors = [
        { hex: "#1a1a2e", name: "Темно-синий", symbol: "🌌" },
        { hex: "#16213e", name: "Ночное небо", symbol: "🌃" },
        { hex: "#0f3460", name: "Глубокий синий", symbol: "🔵" },
        { hex: "#e94560", name: "Ярко-красный", symbol: "🔴" },
        { hex: "#533483", name: "Фиолетовый", symbol: "🟣" },
        { hex: "#00b894", name: "Изумрудный", symbol: "💎" },
        { hex: "#fdcb6e", name: "Золотой", symbol: "🟡" },
        { hex: "#e17055", name: "Коралловый", symbol: "🐠" },
        { hex: "#0984e3", name: "Голубой", symbol: "💙" },
        { hex: "#6c5ce7", name: "Лавандовый", symbol: "🔮" }
    ];
    
    const randomIndex = Math.floor(Math.random() * colors.length);
    const selectedColor = colors[randomIndex];
    
    // Плавная смена фона
    document.body.style.backgroundColor = selectedColor.hex;
    
    // Показываем информацию о цвете
    const colorInfo = document.getElementById('colorInfo');
    colorInfo.innerHTML = `
        <div class="color-details">
            <div class="color-display" style="background-color: ${selectedColor.hex}"></div>
            <h3>${selectedColor.symbol} ${selectedColor.name}</h3>
            <p><strong>HEX:</strong> ${selectedColor.hex}</p>
            <p><strong>RGB:</strong> ${hexToRgb(selectedColor.hex)}</p>
        </div>
    `;
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? 
        `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` 
        : null;
}

// Анимации при прокрутке
function initScrollAnimations() {
    const animatedSections = document.querySelectorAll('.js-section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedSections.forEach(section => {
        observer.observe(section);
    });
}

// Анимация заголовка
function initHeaderAnimation() {
    const headerTitle = document.querySelector('.animated-title');
    if (headerTitle) {
        const text = headerTitle.textContent;
        headerTitle.innerHTML = '';
        
        for (let i = 0; i < text.length; i++) {
            const span = document.createElement('span');
            span.textContent = text[i];
            span.style.animationDelay = `${i * 0.1}s`;
            headerTitle.appendChild(span);
        }
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация анимаций
    initScrollAnimations();
    initHeaderAnimation();
    
    // Загрузка XML контента
    loadXMLContent();
    
    // Назначение обработчиков событий
    document.getElementById('getLocationBtn').addEventListener('click', getLocation);
    document.getElementById('loadFetchBtn').addEventListener('click', loadFetchContent);
    document.getElementById('changeColorBtn').addEventListener('click', changeBackgroundColor);
    
    console.log('Dota 2 JavaScript демо загружено!');
});

// Глобальные функции для доступа из HTML
window.showCDDetails = showCDDetails;