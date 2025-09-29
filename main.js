// Аккордеон: одиночное раскрытие (как в примере)
document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.contains('is-open');
  
      // закрываем все
      document.querySelectorAll('.faq-item.is-open').forEach(i => {
        i.classList.remove('is-open');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
  
      // открываем, если кликнули по закрытому
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
  





  const button = document.querySelector('header.only-mobile > div > button')
  const burger = document.querySelector('.burger')
  let isBurgerOpen = false
  const burgerExit = document.querySelector('.burger-exit-area')

const html = document.querySelector('html')
  button.addEventListener('click', () => {

    if (isBurgerOpen) {
      burger.style.display = `none`
      burgerExit.style.display = `none`
      isBurgerOpen = false


      document.body.style.overflowY = 'auto';
      html.style.overflowY = 'auto';
      
    } else {
      burger.style.display = `flex`
      burgerExit.style.display = `flex`
      isBurgerOpen = true

      document.body.style.overflowY = 'hidden';
      html.style.overflowY = 'hidden';
    }
    
  })

  burgerExit.addEventListener('click', () => {
    burger.style.display = `none`
    burgerExit.style.display = `none`
    isBurgerOpen = false
    
    document.body.style.overflowY = 'auto';
    html.style.overflowY = 'auto';
  })


  document.addEventListener("DOMContentLoaded", () => {
    // находим все ссылки внутри .burger
    const links = document.querySelectorAll(".burger a");

    links.forEach(link => {
      link.addEventListener("click", event => {
        burger.style.display = `none`
        burgerExit.style.display = `none`
        isBurgerOpen = false
        document.body.style.overflowY = 'auto';
        html.style.overflowY = 'auto';
      });
    });
  });



  const button2 = document.querySelector('.card-button-1')
  const burger2 = document.querySelector('.burger2')
  let isBurgerOpen2 = false
  const burgerExit2 = document.querySelector('.burger-exit-area2')


  button2.addEventListener('click', (event) => {
    event.preventDefault(); // отменяем переход по ссылке

    if (isBurgerOpen2) {
      burger2.classList.add(`fade-in`)
      burger2.classList.remove(`fade-out`)
      isBurgerOpen2 = false


      
    } else {
      burger2.classList.add(`fade-in`)
      burger2.classList.remove(`fade-out`)
      isBurgerOpen2 = true


    }
    
  })