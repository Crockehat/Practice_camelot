////////////////////////////////////////_ПЕРВЫЙ_СЛАЙДЕР_//////////////////////////////////////////////////////////////

let slider_iguess_slide = document.querySelector('.slider_iguess_slide')

let first_counter = -1

const arrPost = [
    {
        big_text: 'Промо-код "RoundTable"',
        text_1: 'Скидка 10% по промо-коду',
        text_2: 'при бронировании через сайт.'
    },
    {
        big_text: 'Люкс по цене полулюкса?',
        text_1: 'Оплатите проживание на месяц и получите скидку на каждый день',
        text_2: 'проживания в наших номерах люкс'
    },
    {
        big_text: 'Погрузитесь в сказку!',
        text_1: 'романтический уикенд скидкой 20%, романтическим ужином и бесплатным',
        text_2: 'спа-уходом для двоих.'
    },
    {
        big_text: 'Скидка 15% на проживание',
        text_1: 'Зарегистрируйтесь в нашей программе лояльности и получите скидку',
        text_2: '15% на весь период проживания!'
    },
]

let first_back = document.querySelector('#first_slider_button_back')
let first_forth = document.querySelector('#first_slider_button_forth')

first_back.addEventListener('click', () => {
    decreaseProgress()
    first_counter--
    if(first_counter < 0){
        first_counter = 3
    }
    slider_iguess_slide.innerHTML = `
        <p class="slide_big_text">${arrPost[first_counter].big_text}</p>
        <div>
        <p>${arrPost[first_counter].text_1}</p>
        <p>${arrPost[first_counter].text_2}</p>
        </div>
        <button class="rent_btn">Забронировать сейчас</button>
        `
})

first_forth.addEventListener('click', () => {
    increaseProgress()
    first_counter++
    if(first_counter === 4){
        first_counter = 0
    }
    slider_iguess_slide.innerHTML = `
        <p class="slide_big_text">${arrPost[first_counter].big_text}</p>
        <div>
        <p>${arrPost[first_counter].text_1}</p>
        <p>${arrPost[first_counter].text_2}</p>
        </div>
        <button class="rent_btn">Забронировать сейчас</button>
        `
})

let progres = document.querySelector('.progres')

let progresbar = document.querySelector('.progresbar')

let currentProgress = 19.75;

        function increaseProgress() {
                currentProgress += 19.75;
                progresbar.style.width = currentProgress + 'px';
                if (currentProgress > 79) {
                currentProgress = 19.75;
                progresbar.style.width = currentProgress + 'px';
                }
        }
        function decreaseProgress() {
                currentProgress -= 19.75;
                progresbar.style.width = currentProgress + 'px';
                if (currentProgress < 19.75) {
                currentProgress = 79;
                progresbar.style.width = currentProgress + 'px';
                }
        }

const first_interval = setInterval(function() {
    increaseProgress()
    first_counter++
    if(first_counter === 4){
        first_counter = 0
    }
    slider_iguess_slide.innerHTML = `
        <p class="slide_big_text">${arrPost[first_counter].big_text}</p>
        <div>
        <p>${arrPost[first_counter].text_1}</p>
        <p>${arrPost[first_counter].text_2}</p>
        </div>
        <button class="rent_btn">Забронировать сейчас</button>
        `
}, 10000)
////////////////////////////////////////_СПЕЦ_ПРЕДЛОЖЕНИЯ_СЛАЙДЕР_//////////////////////////////////////////////////////////////

const special_slides = Array.from(document.querySelectorAll('.special_slider_slide'))
const special_slide_texts = Array.from(document.querySelectorAll('.special_slider_slide_text'))

const special_slider_button_back = document.querySelector('#special_slider_button_back')
const special_slider_button_forth = document.querySelector('#special_slider_button_forth')

let special_counter = 3

let special_slide = special_slides[special_counter]
    special_slide.classList.toggle("special_slider_slide_fake_hover")
let special_slide_text = special_slide_texts[special_counter]
    special_slide_text.classList.toggle("special_slider_slide_text_fake_hover")

special_slider_button_back.addEventListener('click', (e) => {
    special_counter--
    if(special_counter < 0){
        special_counter = 3
    }
    let prev_special_slide
    if(special_counter === 3){
        prev_special_slide = special_slides[0]
    }else{
        prev_special_slide = special_slides[special_counter + 1]
    }
    let special_slide = special_slides[special_counter]
    special_slide.classList.toggle("special_slider_slide_fake_hover")
    prev_special_slide.classList.remove("special_slider_slide_fake_hover")

    let prev_special_slide_text
    if(special_counter === 3){
        prev_special_slide_text = special_slide_texts[0]
    }else{
        prev_special_slide_text = special_slide_texts[special_counter + 1]
    }
    let special_slide_text = special_slide_texts[special_counter]
    special_slide_text.classList.toggle("special_slider_slide_text_fake_hover")
    prev_special_slide_text.classList.remove("special_slider_slide_text_fake_hover")
})

special_slider_button_forth.addEventListener('click', (e) => {
    special_counter++
    if(special_counter === 4){
        special_counter = 0
    }
    let prev_special_slide
    if(special_counter === 0){
        prev_special_slide = special_slides[3]
    }else{
        prev_special_slide = special_slides[special_counter - 1]
    }
    let special_slide = special_slides[special_counter]
    special_slide.classList.toggle("special_slider_slide_fake_hover")
    prev_special_slide.classList.remove("special_slider_slide_fake_hover")

    let prev_special_slide_text
    if(special_counter === 0){
        prev_special_slide_text = special_slide_texts[3]
    }else{
        prev_special_slide_text = special_slide_texts[special_counter - 1]
    }
    let special_slide_text = special_slide_texts[special_counter]
    special_slide_text.classList.toggle("special_slider_slide_text_fake_hover")
    prev_special_slide_text.classList.remove("special_slider_slide_text_fake_hover")
})

const intervalId = setInterval(function() {
    special_counter++
    if(special_counter === 4){
        special_counter = 0
    }
    let prev_special_slide
    if(special_counter === 0){
        prev_special_slide = special_slides[3]
    }else{
        prev_special_slide = special_slides[special_counter - 1]
    }
    let special_slide = special_slides[special_counter]
    special_slide.classList.toggle("special_slider_slide_fake_hover")
    prev_special_slide.classList.remove("special_slider_slide_fake_hover")

    let prev_special_slide_text
    if(special_counter === 0){
        prev_special_slide_text = special_slide_texts[3]
    }else{
        prev_special_slide_text = special_slide_texts[special_counter - 1]
    }
    let special_slide_text = special_slide_texts[special_counter]
    special_slide_text.classList.toggle("special_slider_slide_text_fake_hover")
    prev_special_slide_text.classList.remove("special_slider_slide_text_fake_hover")
}, 10000)

////////////////////////////////////////_КОММЕНТАРИИ_//////////////////////////////////////////////////////////////
let progres_1 = document.querySelector('.progres_1')

let currentProgress_1 = 20;

        function increaseProgress_1() {
          if(currentProgress_1 < 160){
                currentProgress_1 += 20;
                progres_1.style.width = currentProgress_1 + 'px';
          }
        }

        function decreaseProgress_1() {
          if(currentProgress_1 > 20){
                currentProgress_1 -= 20;
                progres_1.style.width = currentProgress_1 + 'px';
          }
        }

let slider = document.querySelector('.slider'),
  rewiews_scroller = document.querySelector('.rewiews_scroller'),
  sliderTrack = document.querySelector('.slider_track'),
  rewiews = document.querySelectorAll('.rewiew'),
  rewiews_scroller_controls_button_back = document.querySelector('#rewiews_scroller_controls_button_back'),
  rewiews_scroller_controls_button_forth = document.querySelector('#rewiews_scroller_controls_button_forth'),
  slideWidth = rewiews[0].offsetWidth,
  slideIndex = 0,
  posInit = 0,
  posX1 = 0,
  posX2 = 0,
  posY1 = 0,
  posY2 = 0,
  posFinal = 0,
  isSwipe = false,
  isScroll = false,
  allowSwipe = true,
  transition = true,
  nextTrf = 0,
  prevTrf = 0,
  lastTrf = --rewiews.length * slideWidth,
  posThreshold = rewiews[0].offsetWidth * 0.35,
  trfRegExp = /([-0-9.]+(?=px))/,
  
  getEvent = function() {
    return (event.type.search('touch') !== -1) ? event.touches[0] : event;
  },
  slide = function() {
    if (transition) {
      sliderTrack.style.transition = 'transform .5s';
    }
    sliderTrack.style.transform = `translate3d(-${slideIndex * slideWidth}px, 0px, 0px)`;

    rewiews_scroller_controls_button_back.classList.toggle('disabled', slideIndex === 0);
    rewiews_scroller_controls_button_forth.classList.toggle('disabled', slideIndex === --rewiews.length);
  },
  swipeStart = function() {
    let evt = getEvent();

    if (allowSwipe) {

      transition = true;

      nextTrf = (slideIndex + 1) * -slideWidth;
      prevTrf = (slideIndex - 1) * -slideWidth;

      posInit = posX1 = evt.clientX;
      posY1 = evt.clientY;

      sliderTrack.style.transition = '';

      document.addEventListener('touchmove', swipeAction);
      document.addEventListener('mousemove', swipeAction);
      document.addEventListener('touchend', swipeEnd);
      document.addEventListener('mouseup', swipeEnd);

      rewiews_scroller.classList.remove('grab');
      rewiews_scroller.classList.add('grabbing');
    }
  },
  swipeAction = function() {

    let evt = getEvent(),
      style = sliderTrack.style.transform,
      transform = +style.match(trfRegExp)[0];

    posX2 = posX1 - evt.clientX;
    posX1 = evt.clientX;

    posY2 = posY1 - evt.clientY;
    posY1 = evt.clientY;

    // определение действия свайп или скролл
    if (!isSwipe && !isScroll) {
      let posY = Math.abs(posY2);
      if (posY > 7 || posX2 === 0) {
        isScroll = true;
        allowSwipe = false;
      } else if (posY < 7) {
        isSwipe = true;
      }
    }

    if (isSwipe) {
      // запрет ухода влево на первом слайде
      if (slideIndex === 0) {
        if (posInit < posX1) {
          setTransform(transform, 0);
          return;
        } else {
          allowSwipe = true;
        }
      }

      // запрет ухода вправо на последнем слайде
      if (slideIndex === --rewiews.length) {
        if (posInit > posX1) {
          setTransform(transform, lastTrf);
          return;
        } else {
          allowSwipe = true;
        }
      }

      // запрет протаскивания дальше одного слайда
      if (posInit > posX1 && transform < nextTrf || posInit < posX1 && transform > prevTrf) {
        reachEdge();
        return;
      }

      // двигаем слайд
      sliderTrack.style.transform = `translate3d(${transform - posX2}px, 0px, 0px)`;
    }

  },
  swipeEnd = function() {
    posFinal = posInit - posX1;

    isScroll = false;
    isSwipe = false;

    document.removeEventListener('touchmove', swipeAction);
    document.removeEventListener('mousemove', swipeAction);
    document.removeEventListener('touchend', swipeEnd);
    document.removeEventListener('mouseup', swipeEnd);

    rewiews_scroller.classList.add('grab');
    rewiews_scroller.classList.remove('grabbing');

    if (allowSwipe) {
      if (Math.abs(posFinal) > posThreshold) {
        if (posInit < posX1) {
          if (slideIndex > 0){
            slideIndex--;
          }
          decreaseProgress_1()
        } else if (posInit > posX1) {
          if (slideIndex < 7){
            slideIndex++;
          }
          increaseProgress_1()
        }
      }

      if (posInit !== posX1) {
        allowSwipe = false;
        slide();
      } else {
        allowSwipe = true;
      }

    } else {
      allowSwipe = true;
    }

  },
  setTransform = function(transform, comapreTransform) {
    if (transform >= comapreTransform) {
      if (transform > comapreTransform) {
        sliderTrack.style.transform = `translate3d(${comapreTransform}px, 0px, 0px)`;
      }
    }
    allowSwipe = false;
  },
  reachEdge = function() {
    transition = false;
    swipeEnd();
    allowSwipe = true;
  };

sliderTrack.style.transform = 'translate3d(0px, 0px, 0px)';
rewiews_scroller.classList.add('grab');

sliderTrack.addEventListener('transitionend', () => allowSwipe = true);
slider.addEventListener('touchstart', swipeStart);
slider.addEventListener('mousedown', swipeStart);

rewiews_scroller_controls_button_forth.addEventListener('click', function() {
          if (slideIndex < 7){
            slideIndex++;
          }
    slide();
    increaseProgress_1()
});

rewiews_scroller_controls_button_back.addEventListener('click', function() {
          if (slideIndex > 0){
            slideIndex--;
          }
    slide();
    decreaseProgress_1()
});

let read_all = document.querySelectorAll('.read_all')

let bunch_of_text = document.querySelectorAll('.bunch_of_text')

read_all.forEach((el, index) => el.addEventListener('click', (e) => {
    bunch_of_text[index].classList.toggle('hidden')
    el.classList.toggle('hidden')
}))

////////////////////////////////////////_ СЛАЙДЕР_"СТАНДАРТ"_//////////////////////////////////////////////////////////////

let room_slider_info_progress_1 = document.querySelector('#room_slider_info_progress_1')

let room_slider_info_currentProgress_1 = 13;

        function increase_room_slider_info_Progress_1() {
          if(room_slider_info_currentProgress_1 < 78){
                room_slider_info_currentProgress_1 += 13;
                room_slider_info_progress_1.style.width = room_slider_info_currentProgress_1 + 'px';
          }
        }

        function decrease_room_slider_info_Progress_1() {
          if(room_slider_info_currentProgress_1 > 13){
                room_slider_info_currentProgress_1 -= 13;
                room_slider_info_progress_1.style.width = room_slider_info_currentProgress_1 + 'px';
          }
        }

let room_slider_1 = document.querySelector('#room_slider_1'),
  room_slider_list_1 = document.querySelector('#room_slider_list_1'),
  sliderTrack_1 = document.querySelector('#room_slider_track_1'),
  room_slider_slides_1 = document.querySelectorAll('#room_slider_slide_1'),
  room_slider_cont_button_back_1 = document.querySelector('#room_slider_cont_button_back_1'),
  room_slider_cont_button_forth_1 = document.querySelector('#room_slider_cont_button_forth_1'),
  slideWidth_1 = room_slider_slides_1[0].offsetWidth,
  slideIndex_1 = 0,
  posInit_1 = 0,
  posX1_1 = 0,
  posX2_1 = 0,
  posY1_1 = 0,
  posY2_1 = 0,
  posFinal_1 = 0,
  isSwipe_1 = false,
  isScroll_1 = false,
  allowSwipe_1 = true,
  transition_1 = true,
  nextTrf_1 = 0,
  prevTrf_1 = 0,
  lastTrf_1 = --room_slider_slides_1.length * slideWidth_1,
  posThreshold_1 = room_slider_slides_1[0].offsetWidth * 0.35,
  trfRegExp_1 = /([-0-9.]+(?=px))/,
  
  getEvent_1 = function() {
    return (event.type.search('touch') !== -1) ? event.touches[0] : event;
  },
  slide_1 = function() {
    if (transition_1) {
      sliderTrack_1.style.transition_1 = 'transform .5s';
    }
    sliderTrack_1.style.transform = `translate3d(-${slideIndex_1 * slideWidth_1}px, 0px, 0px)`;

    room_slider_cont_button_back_1.classList.toggle('disabled', slideIndex_1 === 0);
    room_slider_cont_button_forth_1.classList.toggle('disabled', slideIndex_1 === --room_slider_slides_1.length);
  },
  swipeStart_1 = function() {
    let evt = getEvent_1();

    if (allowSwipe_1) {

      transition_1 = true;

      nextTrf_1 = (slideIndex_1 + 1) * -slideWidth_1;
      prevTrf_1 = (slideIndex_1 - 1) * -slideWidth_1;

      posInit_1 = posX1_1 = evt.clientX;
      posY1_1 = evt.clientY;

      sliderTrack_1.style.transition_1 = '';

      document.addEventListener('touchmove', swipeAction_1);
      document.addEventListener('mousemove', swipeAction_1);
      document.addEventListener('touchend', swipeEnd_1);
      document.addEventListener('mouseup', swipeEnd_1);

      room_slider_list_1.classList.remove('grab');
      room_slider_list_1.classList.add('grabbing');
    }
  },
  swipeAction_1 = function() {

    let evt = getEvent_1(),
      style = sliderTrack_1.style.transform,
      transform = +style.match(trfRegExp_1)[0];

    posX2_1 = posX1_1 - evt.clientX;
    posX1_1 = evt.clientX;

    posY2_1 = posY1_1 - evt.clientY;
    posY1_1 = evt.clientY;

    // определение действия свайп или скролл
    if (!isSwipe_1 && !isScroll_1) {
      let posY = Math.abs(posY2_1);
      if (posY > 7 || posX2_1 === 0) {
        isScroll_1 = true;
        allowSwipe_1 = false;
      } else if (posY < 7) {
        isSwipe_1 = true;
      }
    }

    if (isSwipe_1) {
      // запрет ухода влево на первом слайде
      if (slideIndex_1 === 0) {
        if (posInit_1 < posX1_1) {
          setTransform_1(transform, 0);
          return;
        } else {
          allowSwipe_1 = true;
        }
      }

      // запрет ухода вправо на последнем слайде
      if (slideIndex_1 === --room_slider_slides_1.length) {
        if (posInit_1 > posX1_1) {
          setTransform_1(transform, lastTrf_1);
          return;
        } else {
          allowSwipe_1 = true;
        }
      }

      // запрет протаскивания дальше одного слайда
      if (posInit_1 > posX1_1 && transform < nextTrf_1 || posInit_1 < posX1_1 && transform > prevTrf_1) {
        reachEdge_1();
        return;
      }

      // двигаем слайд
      sliderTrack_1.style.transform = `translate3d(${transform - posX2_1}px, 0px, 0px)`;
    }

  },
  swipeEnd_1 = function() {
    posFinal_1 = posInit_1 - posX1_1;

    isScroll_1 = false;
    isSwipe_1 = false;

    document.removeEventListener('touchmove', swipeAction_1);
    document.removeEventListener('mousemove', swipeAction_1);
    document.removeEventListener('touchend', swipeEnd_1);
    document.removeEventListener('mouseup', swipeEnd_1);

    room_slider_list_1.classList.add('grab');
    room_slider_list_1.classList.remove('grabbing');

    if (allowSwipe_1) {
      if (Math.abs(posFinal_1) > posThreshold_1) {
        if (posInit_1 < posX1_1) {
          if (slideIndex_1 > 0){
            slideIndex_1--;
          }
          decrease_room_slider_info_Progress_1()
        } else if (posInit_1 > posX1_1) {
          if (slideIndex_1 < 5){
            slideIndex_1++;
          }
          increase_room_slider_info_Progress_1()
        }
      }

      if (posInit_1 !== posX1_1) {
        allowSwipe_1 = false;
        slide_1();
      } else {
        allowSwipe_1 = true;
      }

    } else {
      allowSwipe_1 = true;
    }

  },
  setTransform_1 = function(transform, comapreTransform) {
    if (transform >= comapreTransform) {
      if (transform > comapreTransform) {
        sliderTrack_1.style.transform = `translate3d(${comapreTransform}px, 0px, 0px)`;
      }
    }
    allowSwipe_1 = false;
  },
  reachEdge_1 = function() {
    transition_1 = false;
    swipeEnd_1();
    allowSwipe_1 = true;
  };

sliderTrack_1.style.transform = 'translate3d(0px, 0px, 0px)';
room_slider_list_1.classList.add('grab');

sliderTrack_1.addEventListener('transitionend', () => allowSwipe_1 = true);
room_slider_1.addEventListener('touchstart', swipeStart_1);
room_slider_1.addEventListener('mousedown', swipeStart_1);

room_slider_cont_button_forth_1.addEventListener('click', function() {
          if (slideIndex_1 < 5){
            slideIndex_1++;
          }
    slide_1();
    increase_room_slider_info_Progress_1()
});

room_slider_cont_button_back_1.addEventListener('click', function() {
          if (slideIndex_1 > 0){
            slideIndex_1--;
          }
    slide_1();
    decrease_room_slider_info_Progress_1()
});

////////////////////////////////////////_ СЛАЙДЕР_"ПОЛУЛЮКС"_//////////////////////////////////////////////////////////////

let room_slider_info_progress_2 = document.querySelector('#room_slider_info_progress_2')

let room_slider_info_currentProgress_2 = 13;

        function increase_room_slider_info_Progress_2() {
          if(room_slider_info_currentProgress_2 < 78){
                room_slider_info_currentProgress_2 += 13;
                room_slider_info_progress_2.style.width = room_slider_info_currentProgress_2 + 'px';
          }
        }

        function decrease_room_slider_info_Progress_2() {
          if(room_slider_info_currentProgress_2 > 13){
                room_slider_info_currentProgress_2 -= 13;
                room_slider_info_progress_2.style.width = room_slider_info_currentProgress_2 + 'px';
          }
        }

let room_slider_2 = document.querySelector('#room_slider_2'),
  room_slider_list_2 = document.querySelector('#room_slider_list_2'),
  sliderTrack_2 = document.querySelector('#room_slider_track_2'),
  room_slider_slides_2 = document.querySelectorAll('#room_slider_slide_2'),
  room_slider_cont_button_back_2 = document.querySelector('#room_slider_cont_button_back_2'),
  room_slider_cont_button_forth_2 = document.querySelector('#room_slider_cont_button_forth_2'),
  slideWidth_2 = room_slider_slides_2[0].offsetWidth,
  slideIndex_2 = 0,
  posInit_2 = 0,
  posX1_2 = 0,
  posX2_2 = 0,
  posY1_2 = 0,
  posY2_2 = 0,
  posFinal_2 = 0,
  isSwipe_2 = false,
  isScroll_2 = false,
  allowSwipe_2 = true,
  transition_2 = true,
  nextTrf_2 = 0,
  prevTrf_2 = 0,
  lastTrf_2 = --room_slider_slides_2.length * slideWidth_2,
  posThreshold_2 = room_slider_slides_2[0].offsetWidth * 0.35,
  trfRegExp_2 = /([-0-9.]+(?=px))/,
  
  getEvent_2 = function() {
    return (event.type.search('touch') !== -1) ? event.touches[0] : event;
  },
  slide_2 = function() {
    if (transition_2) {
      sliderTrack_2.style.transition_2 = 'transform .5s';
    }
    sliderTrack_2.style.transform = `translate3d(-${slideIndex_2 * slideWidth_2}px, 0px, 0px)`;

    room_slider_cont_button_back_2.classList.toggle('disabled', slideIndex_2 === 0);
    room_slider_cont_button_forth_2.classList.toggle('disabled', slideIndex_2 === --room_slider_slides_2.length);
  },
  swipeStart_2 = function() {
    let evt = getEvent_2();

    if (allowSwipe_2) {

      transition_2 = true;

      nextTrf_2 = (slideIndex_2 + 1) * -slideWidth_2;
      prevTrf_2 = (slideIndex_2 - 1) * -slideWidth_2;

      posInit_2 = posX1_2 = evt.clientX;
      posY1_2 = evt.clientY;

      sliderTrack_2.style.transition_2 = '';

      document.addEventListener('touchmove', swipeAction_2);
      document.addEventListener('mousemove', swipeAction_2);
      document.addEventListener('touchend', swipeEnd_2);
      document.addEventListener('mouseup', swipeEnd_2);

      room_slider_list_2.classList.remove('grab');
      room_slider_list_2.classList.add('grabbing');
    }
  },
  swipeAction_2 = function() {

    let evt = getEvent_2(),
      style = sliderTrack_2.style.transform,
      transform = +style.match(trfRegExp_2)[0];

    posX2_2 = posX1_2 - evt.clientX;
    posX1_2 = evt.clientX;

    posY2_2 = posY1_2 - evt.clientY;
    posY1_2 = evt.clientY;

    // определение действия свайп или скролл
    if (!isSwipe_2 && !isScroll_2) {
      let posY = Math.abs(posY2_2);
      if (posY > 7 || posX2_2 === 0) {
        isScroll_2 = true;
        allowSwipe_2 = false;
      } else if (posY < 7) {
        isSwipe_2 = true;
      }
    }

    if (isSwipe_2) {
      // запрет ухода влево на первом слайде
      if (slideIndex_2 === 0) {
        if (posInit_2 < posX1_2) {
          setTransform_2(transform, 0);
          return;
        } else {
          allowSwipe_2 = true;
        }
      }

      // запрет ухода вправо на последнем слайде
      if (slideIndex_2 === --room_slider_slides_2.length) {
        if (posInit_2 > posX1_2) {
          setTransform_2(transform, lastTrf_2);
          return;
        } else {
          allowSwipe_2 = true;
        }
      }

      // запрет протаскивания дальше одного слайда
      if (posInit_2 > posX1_2 && transform < nextTrf_2 || posInit_2 < posX1_2 && transform > prevTrf_2) {
        reachEdge_2();
        return;
      }

      // двигаем слайд
      sliderTrack_2.style.transform = `translate3d(${transform - posX2_2}px, 0px, 0px)`;
    }

  },
  swipeEnd_2 = function() {
    posFinal_2 = posInit_2 - posX1_2;

    isScroll_2 = false;
    isSwipe_2 = false;

    document.removeEventListener('touchmove', swipeAction_2);
    document.removeEventListener('mousemove', swipeAction_2);
    document.removeEventListener('touchend', swipeEnd_2);
    document.removeEventListener('mouseup', swipeEnd_2);

    room_slider_list_2.classList.add('grab');
    room_slider_list_2.classList.remove('grabbing');

    if (allowSwipe_2) {
      if (Math.abs(posFinal_2) > posThreshold_2) {
        if (posInit_2 < posX1_2) {
          if (slideIndex_2 > 0){
            slideIndex_2--;
          }
          decrease_room_slider_info_Progress_2()
        } else if (posInit_2 > posX1_2) {
          if (slideIndex_2 < 5){
            slideIndex_2++;
          }
          increase_room_slider_info_Progress_2()
        }
      }

      if (posInit_2 !== posX1_2) {
        allowSwipe_2 = false;
        slide_2();
      } else {
        allowSwipe_2 = true;
      }

    } else {
      allowSwipe_2 = true;
    }

  },
  setTransform_2 = function(transform, comapreTransform) {
    if (transform >= comapreTransform) {
      if (transform > comapreTransform) {
        sliderTrack_2.style.transform = `translate3d(${comapreTransform}px, 0px, 0px)`;
      }
    }
    allowSwipe_2 = false;
  },
  reachEdge_2 = function() {
    transition_2 = false;
    swipeEnd_2();
    allowSwipe_2 = true;
  };

sliderTrack_2.style.transform = 'translate3d(0px, 0px, 0px)';
room_slider_list_2.classList.add('grab');

sliderTrack_2.addEventListener('transitionend', () => allowSwipe_2 = true);
room_slider_2.addEventListener('touchstart', swipeStart_2);
room_slider_2.addEventListener('mousedown', swipeStart_2);

room_slider_cont_button_forth_2.addEventListener('click', function() {
          if (slideIndex_2 < 5){
            slideIndex_2++;
          }
    slide_2();
    increase_room_slider_info_Progress_2()
});

room_slider_cont_button_back_2.addEventListener('click', function() {
          if (slideIndex_2 > 0){
            slideIndex_2--;
          }
    slide_2();
    decrease_room_slider_info_Progress_2()
});

////////////////////////////////////////_ СЛАЙДЕР_"ЛЮКС"_//////////////////////////////////////////////////////////////

let room_slider_info_progress_3 = document.querySelector('#room_slider_info_progress_3')

let room_slider_info_currentProgress_3 = 13;

        function increase_room_slider_info_Progress_3() {
          if(room_slider_info_currentProgress_3 < 78){
                room_slider_info_currentProgress_3 += 13;
                room_slider_info_progress_3.style.width = room_slider_info_currentProgress_3 + 'px';
          }
        }

        function decrease_room_slider_info_Progress_3() {
          if(room_slider_info_currentProgress_3 > 13){
                room_slider_info_currentProgress_3 -= 13;
                room_slider_info_progress_3.style.width = room_slider_info_currentProgress_3 + 'px';
          }
        }

let room_slider_3 = document.querySelector('#room_slider_3'),
  room_slider_list_3 = document.querySelector('#room_slider_list_3'),
  sliderTrack_3 = document.querySelector('#room_slider_track_3'),
  room_slider_slides_3 = document.querySelectorAll('#room_slider_slide_3'),
  room_slider_cont_button_back_3 = document.querySelector('#room_slider_cont_button_back_3'),
  room_slider_cont_button_forth_3 = document.querySelector('#room_slider_cont_button_forth_3'),
  slideWidth_3 = room_slider_slides_3[0].offsetWidth,
  slideIndex_3 = 0,
  posInit_3 = 0,
  posX1_3 = 0,
  posX2_3 = 0,
  posY1_3 = 0,
  posY2_3 = 0,
  posFinal_3 = 0,
  isSwipe_3 = false,
  isScroll_3 = false,
  allowSwipe_3 = true,
  transition_3 = true,
  nextTrf_3 = 0,
  prevTrf_3 = 0,
  lastTrf_3 = --room_slider_slides_3.length * slideWidth_3,
  posThreshold_3 = room_slider_slides_3[0].offsetWidth * 0.35,
  trfRegExp_3 = /([-0-9.]+(?=px))/,
  
  getEvent_3 = function() {
    return (event.type.search('touch') !== -1) ? event.touches[0] : event;
  },
  slide_3 = function() {
    if (transition_3) {
      sliderTrack_3.style.transition_3 = 'transform .5s';
    }
    sliderTrack_3.style.transform = `translate3d(-${slideIndex_3 * slideWidth_3}px, 0px, 0px)`;

    room_slider_cont_button_back_3.classList.toggle('disabled', slideIndex_3 === 0);
    room_slider_cont_button_forth_3.classList.toggle('disabled', slideIndex_3 === --room_slider_slides_3.length);
  },
  swipeStart_3 = function() {
    let evt = getEvent_3();

    if (allowSwipe_3) {

      transition_3 = true;

      nextTrf_3 = (slideIndex_3 + 1) * -slideWidth_3;
      prevTrf_3 = (slideIndex_3 - 1) * -slideWidth_3;

      posInit_3 = posX1_3 = evt.clientX;
      posY1_3 = evt.clientY;

      sliderTrack_3.style.transition_3 = '';

      document.addEventListener('touchmove', swipeAction_3);
      document.addEventListener('mousemove', swipeAction_3);
      document.addEventListener('touchend', swipeEnd_3);
      document.addEventListener('mouseup', swipeEnd_3);

      room_slider_list_3.classList.remove('grab');
      room_slider_list_3.classList.add('grabbing');
    }
  },
  swipeAction_3 = function() {

    let evt = getEvent_3(),
      style = sliderTrack_3.style.transform,
      transform = +style.match(trfRegExp_3)[0];

    posX2_3 = posX1_3 - evt.clientX;
    posX1_3 = evt.clientX;

    posY2_3 = posY1_3 - evt.clientY;
    posY1_3 = evt.clientY;

    // определение действия свайп или скролл
    if (!isSwipe_3 && !isScroll_3) {
      let posY = Math.abs(posY2_3);
      if (posY > 7 || posX2_3 === 0) {
        isScroll_3 = true;
        allowSwipe_3 = false;
      } else if (posY < 7) {
        isSwipe_3 = true;
      }
    }

    if (isSwipe_3) {
      // запрет ухода влево на первом слайде
      if (slideIndex_3 === 0) {
        if (posInit_3 < posX1_3) {
          setTransform_3(transform, 0);
          return;
        } else {
          allowSwipe_3 = true;
        }
      }

      // запрет ухода вправо на последнем слайде
      if (slideIndex_3 === --room_slider_slides_3.length) {
        if (posInit_3 > posX1_3) {
          setTransform_3(transform, lastTrf_3);
          return;
        } else {
          allowSwipe_3 = true;
        }
      }

      // запрет протаскивания дальше одного слайда
      if (posInit_3 > posX1_3 && transform < nextTrf_3 || posInit_3 < posX1_3 && transform > prevTrf_3) {
        reachEdge_3();
        return;
      }

      // двигаем слайд
      sliderTrack_3.style.transform = `translate3d(${transform - posX2_3}px, 0px, 0px)`;
    }

  },
  swipeEnd_3 = function() {
    posFinal_3 = posInit_3 - posX1_3;

    isScroll_3 = false;
    isSwipe_3 = false;

    document.removeEventListener('touchmove', swipeAction_3);
    document.removeEventListener('mousemove', swipeAction_3);
    document.removeEventListener('touchend', swipeEnd_3);
    document.removeEventListener('mouseup', swipeEnd_3);

    room_slider_list_3.classList.add('grab');
    room_slider_list_3.classList.remove('grabbing');

    if (allowSwipe_3) {
      if (Math.abs(posFinal_3) > posThreshold_3) {
        if (posInit_3 < posX1_3) {
          if (slideIndex_3 > 0){
            slideIndex_3--;
          }
          decrease_room_slider_info_Progress_3()
        } else if (posInit_3 > posX1_3) {
          if (slideIndex_3 < 5){
            slideIndex_3++;
          }
          increase_room_slider_info_Progress_3()
        }
      }

      if (posInit_3 !== posX1_3) {
        allowSwipe_3 = false;
        slide_3();
      } else {
        allowSwipe_3 = true;
      }

    } else {
      allowSwipe_3 = true;
    }

  },
  setTransform_3 = function(transform, comapreTransform) {
    if (transform >= comapreTransform) {
      if (transform > comapreTransform) {
        sliderTrack_3.style.transform = `translate3d(${comapreTransform}px, 0px, 0px)`;
      }
    }
    allowSwipe_3 = false;
  },
  reachEdge_3 = function() {
    transition_3 = false;
    swipeEnd_3();
    allowSwipe_3 = true;
  };

sliderTrack_3.style.transform = 'translate3d(0px, 0px, 0px)';
room_slider_list_3.classList.add('grab');

sliderTrack_3.addEventListener('transitionend', () => allowSwipe_3 = true);
room_slider_3.addEventListener('touchstart', swipeStart_3);
room_slider_3.addEventListener('mousedown', swipeStart_3);

room_slider_cont_button_forth_3.addEventListener('click', function() {
          if (slideIndex_3 < 5){
            slideIndex_3++;
          }
    slide_3();
    increase_room_slider_info_Progress_3()
});

room_slider_cont_button_back_3.addEventListener('click', function() {
          if (slideIndex_3 > 0){
            slideIndex_3--;
          }
    slide_3();
    decrease_room_slider_info_Progress_3()
});

////////////////////////////////////////_ СПЕЦ_АДАПТИВ_//////////////////////////////////////////////////////////////

let room_slider_info_progress_4 = document.querySelector('.progres_99')

let room_slider_info_currentProgress_4 = 19.5;

        function increase_room_slider_info_Progress_4() {
          if(room_slider_info_currentProgress_4 < 78){
                room_slider_info_currentProgress_4 += 19.5;
                room_slider_info_progress_4.style.width = room_slider_info_currentProgress_4 + 'px';
          }
        }

        function decrease_room_slider_info_Progress_4() {
          if(room_slider_info_currentProgress_4 >  19.5){
                room_slider_info_currentProgress_4 -= 19.5;
                room_slider_info_progress_4.style.width = room_slider_info_currentProgress_4 + 'px';
          }
        }

let room_slider_4 = document.querySelector('.special_adaptive_slider'),
  room_slider_list_4 = document.querySelector('.special_adaptive_sliderList'),
  sliderTrack_4 = document.querySelector('.special_adaptive_sliderTrack'),
  room_slider_slides_4 = document.querySelectorAll('.special_adaptive_slide'),
  room_slider_cont_button_back_4 = document.querySelector('#special_adaptive_controls_button_back'),
  room_slider_cont_button_forth_4 = document.querySelector('#special_adaptive_controls_button_forth'),
  slideWidth_4 = room_slider_slides_4[0].offsetWidth,
  slideIndex_4 = 0,
  posInit_4 = 0,
  posX1_4 = 0,
  posX2_4 = 0,
  posY1_4 = 0,
  posY2_4 = 0,
  posFinal_4 = 0,
  isSwipe_4 = false,
  isScroll_4 = false,
  allowSwipe_4 = true,
  transition_4 = true,
  nextTrf_4 = 0,
  prevTrf_4 = 0,
  lastTrf_4 = --room_slider_slides_4.length * slideWidth_4,
  posThreshold_4 = room_slider_slides_4[0].offsetWidth * 0.35,
  trfRegExp_4 = /([-0-9.]+(?=px))/,
  
  getEvent_4 = function() {
    return (event.type.search('touch') !== -1) ? event.touches[0] : event;
  },
  slide_4 = function() {
    if (transition_4) {
      sliderTrack_4.style.transition_4 = 'transform .5s';
    }
    sliderTrack_4.style.transform = `translate3d(-${slideIndex_4 * slideWidth_4}px, 0px, 0px)`;

    room_slider_cont_button_back_4.classList.toggle('disabled', slideIndex_4 === 0);
    room_slider_cont_button_forth_4.classList.toggle('disabled', slideIndex_4 === --room_slider_slides_4.length);
  },
  swipeStart_4 = function() {
    let evt = getEvent_4();

    if (allowSwipe_4) {

      transition_4 = true;

      nextTrf_4 = (slideIndex_4 + 1) * -slideWidth_4;
      prevTrf_4 = (slideIndex_4 - 1) * -slideWidth_4;

      posInit_4 = posX1_4 = evt.clientX;
      posY1_4 = evt.clientY;

      sliderTrack_4.style.transition_4 = '';

      document.addEventListener('touchmove', swipeAction_4);
      document.addEventListener('mousemove', swipeAction_4);
      document.addEventListener('touchend', swipeEnd_4);
      document.addEventListener('mouseup', swipeEnd_4);

      room_slider_list_4.classList.remove('grab');
      room_slider_list_4.classList.add('grabbing');
    }
  },
  swipeAction_4 = function() {

    let evt = getEvent_4(),
      style = sliderTrack_4.style.transform,
      transform = +style.match(trfRegExp_4)[0];

    posX2_4 = posX1_4 - evt.clientX;
    posX1_4 = evt.clientX;

    posY2_4 = posY1_4 - evt.clientY;
    posY1_4 = evt.clientY;

    // определение действия свайп или скролл
    if (!isSwipe_4 && !isScroll_4) {
      let posY = Math.abs(posY2_4);
      if (posY > 7 || posX2_4 === 0) {
        isScroll_4 = true;
        allowSwipe_4 = false;
      } else if (posY < 7) {
        isSwipe_4 = true;
      }
    }

    if (isSwipe_4) {
      // запрет ухода влево на первом слайде
      if (slideIndex_4 === 0) {
        if (posInit_4 < posX1_4) {
          setTransform_4(transform, 0);
          return;
        } else {
          allowSwipe_4 = true;
        }
      }

      // запрет ухода вправо на последнем слайде
      if (slideIndex_4 === --room_slider_slides_4.length) {
        if (posInit_4 > posX1_4) {
          setTransform_4(transform, lastTrf_4);
          return;
        } else {
          allowSwipe_4 = true;
        }
      }

      // запрет протаскивания дальше одного слайда
      if (posInit_4 > posX1_4 && transform < nextTrf_4 || posInit_4 < posX1_4 && transform > prevTrf_4) {
        reachEdge_4();
        return;
      }

      // двигаем слайд
      sliderTrack_4.style.transform = `translate3d(${transform - posX2_4}px, 0px, 0px)`;
    }

  },
  swipeEnd_4 = function() {
    posFinal_4 = posInit_4 - posX1_4;

    isScroll_4 = false;
    isSwipe_4 = false;

    document.removeEventListener('touchmove', swipeAction_4);
    document.removeEventListener('mousemove', swipeAction_4);
    document.removeEventListener('touchend', swipeEnd_4);
    document.removeEventListener('mouseup', swipeEnd_4);

    room_slider_list_4.classList.add('grab');
    room_slider_list_4.classList.remove('grabbing');

    if (allowSwipe_4) {
      if (Math.abs(posFinal_4) > posThreshold_4) {
        if (posInit_4 < posX1_4) {
          if (slideIndex_4 > 0){
            slideIndex_4--;
          }
          decrease_room_slider_info_Progress_4()
        } else if (posInit_4 > posX1_4) {
          if (slideIndex_4 < 3){
            slideIndex_4++;
          }
          increase_room_slider_info_Progress_4()
        }
      }

      if (posInit_4 !== posX1_4) {
        allowSwipe_4 = false;
        slide_4();
      } else {
        allowSwipe_4 = true;
      }

    } else {
      allowSwipe_4 = true;
    }

  },
  setTransform_4 = function(transform, comapreTransform) {
    if (transform >= comapreTransform) {
      if (transform > comapreTransform) {
        sliderTrack_4.style.transform = `translate3d(${comapreTransform}px, 0px, 0px)`;
      }
    }
    allowSwipe_4 = false;
  },
  reachEdge_4 = function() {
    transition_4 = false;
    swipeEnd_4();
    allowSwipe_4 = true;
  };

sliderTrack_4.style.transform = 'translate3d(0px, 0px, 0px)';
room_slider_list_4.classList.add('grab');

sliderTrack_4.addEventListener('transitionend', () => allowSwipe_4 = true);
room_slider_4.addEventListener('touchstart', swipeStart_4);
room_slider_4.addEventListener('mousedown', swipeStart_4);

room_slider_cont_button_forth_4.addEventListener('click', function() {
          if (slideIndex_4 < 3){
            slideIndex_4++;
          }
    slide_4();
    increase_room_slider_info_Progress_4()
});

room_slider_cont_button_back_4.addEventListener('click', function() {
          if (slideIndex_4 > 0){
            slideIndex_4--;
          }
    slide_4();
    decrease_room_slider_info_Progress_4()
});

////////////////////////////////////////_МОДАЛЬНОЕ_ОКНО_//////////////////////////////////////////////////////////////

let modal_bacground = document.querySelector('.modal_bacground')

let X = document.querySelector('.X')

let call_button = document.querySelector('.call_button')

let call_button_as_well = document.querySelector('.call_button_as_well')

let phone_logo = document.querySelector('.phone_logo')

let alright = document.querySelector('.alright')

let yeah_its_done = document.querySelector('.yeah_its_done')

let send_modal = document.querySelector('.send_modal')

let get_yourself_a_call = document.querySelector('.get_yourself_a_call')

let agree_modal = document.querySelector('.agree_modal')

modal_bacground.classList.add('hidden')

yeah_its_done.classList.add('hidden')

X.addEventListener('click', (e) => {
  modal_bacground.classList.add('hidden')
})

call_button.addEventListener('click', (e) => {
  modal_bacground.classList.remove('hidden')
})

call_button_as_well.addEventListener('click', (e) => {
  modal_bacground.classList.remove('hidden')
})

phone_logo.addEventListener('click', (e) => {
  modal_bacground.classList.remove('hidden')
})

alright.addEventListener('click', (e) => {
  modal_bacground.classList.add('hidden')
})

send_modal.addEventListener('click', (e) => {
  if(agree_modal.checked){
      get_yourself_a_call.classList.add('hidden')
      yeah_its_done.classList.remove('hidden')
  } 

})

////////////////////////////////////////_БУРГЕР_МЕНЮ_//////////////////////////////////////////////////////////////

let burger = document.querySelector('.burger')

let bun_top = document.querySelector('.bun_top')

let pattie = document.querySelector('.pattie')

let bun_bottom = document.querySelector('.bun_bottom')

let burger_menu = document.querySelector('.burger_menu')

burger_menu.classList.add('hidden')

burger.addEventListener('click', (e) => {
  if(burger.classList.contains('burger_active')){
      burger.classList.remove('burger_active')
      bun_top.classList.remove('top_active')
      bun_bottom.classList.remove('bottom_active')
      pattie.classList.remove('hidden')
      burger_menu.classList.add('hidden')
  }
  else{
      burger_menu.classList.remove('hidden')
      burger.classList.add('burger_active')
      bun_top.classList.add('top_active')
      bun_bottom.classList.add('bottom_active')
      pattie.classList.add('hidden')
  }
})