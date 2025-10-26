// Основная логика сайта
document.addEventListener('DOMContentLoaded', function() {
    // Обработка теста
    const options = document.querySelectorAll('.option');
    const submitBtn = document.getElementById('submit-test');
    const resultDiv = document.getElementById('test-result');
    const scoreElement = document.getElementById('score');
    const resultText = document.getElementById('result-text');
    
    // Выбор ответа
    options.forEach(option => {
        option.addEventListener('click', function() {
            // Снимаем выделение с других вариантов в этом вопросе
            const parentQuestion = this.closest('.question');
            parentQuestion.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Выделяем выбранный вариант
            this.classList.add('selected');
        });
    });
    
    // Проверка ответов
    submitBtn.addEventListener('click', function() {
        let correctAnswers = 0;
        let totalQuestions = document.querySelectorAll('.question').length;
        
        // Проверяем каждый вопрос
        document.querySelectorAll('.question').forEach(question => {
            const selectedOption = question.querySelector('.option.selected');
            
            if (selectedOption) {
                const isCorrect = selectedOption.getAttribute('data-correct') === 'true';
                
                // Подсвечиваем правильные и неправильные ответы
                question.querySelectorAll('.option').forEach(option => {
                    option.classList.remove('correct', 'incorrect');
                    
                    if (option.getAttribute('data-correct') === 'true') {
                        option.classList.add('correct');
                    } else if (option === selectedOption && !isCorrect) {
                        option.classList.add('incorrect');
                    }
                });
                
                if (isCorrect) {
                    correctAnswers++;
                }
            }
        });
        
        // Показываем результат
        scoreElement.textContent = `${correctAnswers}/${totalQuestions}`;
        
        if (correctAnswers === totalQuestions) {
            resultText.textContent = 'Отлично! Вы отлично усвоили материал о Русско-японской войне.';
        } else if (correctAnswers >= totalQuestions / 2) {
            resultText.textContent = 'Хорошо! Вы хорошо разбираетесь в теме, но есть что повторить.';
        } else {
            resultText.textContent = 'Попробуйте еще раз! Рекомендуем внимательнее изучить материал.';
        }
        
        resultDiv.style.display = 'block';
        
        // Прокручиваем к результату
        resultDiv.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Анимация появления элементов при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Наблюдаем за секциями
    document.querySelectorAll('.content-section').forEach(section => {
        observer.observe(section);
    });
});