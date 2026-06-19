particlesJS("particles-js", {
  particles: {
    number: {
      value: 100
    },
    color: {
      value: "#00ffff"
    },
    line_linked: {
      enable: true,
      color: "#00ffff"
    }
  }
});

const counters=document.querySelectorAll('.counter');

counters.forEach(counter=>{

const update=()=>{

const target=+counter.getAttribute('data-target');

const count=+counter.innerText;

const increment=target/100;

if(count<target){

counter.innerText=Math.ceil(count+increment);

setTimeout(update,20);

}
else{
counter.innerText=target;
}

};

update();

});