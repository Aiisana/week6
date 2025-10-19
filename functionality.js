var tasks = [];
let currentFilter = 'all';
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const filterSel = document.getElementById('filter');
const clearDoneBtn = document.getElementById('clear-done');
const showPresentationBtn = document.getElementById('show-presentation');

console.log("Aisana SE-2428");

addBtn.addEventListener('click', function() {
  addTask();
});

taskInput.addEventListener('keyup', function(e) {
  if (e.key === 'Enter') {
    addTask();
  } else {
    update_list_display();
  }
});

filterSel.addEventListener('change', function() {
  currentFilter = filterSel.value;
  update_list_display();
});

clearDoneBtn.addEventListener('click', function() {
  remove_done();
  update_list_display();
});

showPresentationBtn.addEventListener('click', function() {
  show_ideas();
});

function addTask() {
  var txt = taskInput.value.trim();
  if (!txt) return;
  var newTask = {
    id: Date.now(),
    text: txt,
    done: false
  };
  tasks.push(newTask);
  taskInput.value = '';
  update_list_display();
  console.log("Task added successfully.");
}

function update_list_display() {
  todoList.innerHTML = '';
  let visible = tasks.filter(function(t) {
    if (currentFilter === 'all') return true;
    if (currentFilter === 'active') return !t.done;
    if (currentFilter === 'done') return t.done;
  });

  visible.forEach(function(task) {
    const li = document.createElement('li');
    li.dataset.id = task.id;
    if (task.done) li.classList.add('done');

    // left side text
    const left = document.createElement('div');
    left.className = 'left-side';
    const textSpan = document.createElement('span');
    textSpan.textContent = task.text;
    left.appendChild(textSpan);

    // actions
    const actions = document.createElement('div');
    actions.className = 'actions';

    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = task.done ? 'Undo' : 'Done';
    toggleBtn.className = 'toggle';

    toggleBtn.addEventListener('click', function() {
      toggle_task(task.id);
    });

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'del';
    delBtn.addEventListener('click', function() {
      delete_task(task.id);
    });

    actions.appendChild(toggleBtn);
    actions.appendChild(delBtn);

    li.appendChild(left);
    li.appendChild(actions);

    todoList.appendChild(li);
  });

  render_count();
}

function toggle_task(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id == id) {
      tasks[i].done = !tasks[i].done;
      break;
    }
  }
  update_list_display();
}

function delete_task(id) {
  tasks = tasks.filter(function(t) { return t.id != id; });
  update_list_display();
}

function remove_done() {
  tasks = tasks.filter(function(t) { return !t.done; });
}

function render_count() {
  var count = tasks.length;
  var done = tasks.filter(function(t){ return t.done; }).length;
  var footerNote = document.querySelector('footer small');
  footerNote.textContent = "Total: " + count + " • Completed: " + done;
}

function show_ideas() {
  var popup = document.createElement('div');
  popup.style.position = 'fixed';
  popup.style.left = '50%';
  popup.style.top = '50%';
  popup.style.transform = 'translate(-50%, -50%)';
  popup.style.background = 'linear-gradient(180deg,#ffffff08,#ffb2e62a)';
  popup.style.padding = '18px';
  popup.style.borderRadius = '10px';
  popup.style.maxWidth = '80%';
  popup.style.color = '#fff';
  popup.style.boxShadow = '0 12px 40px rgba(191,72,255,0.35)';

  var h = document.createElement('h4');
  h.textContent = 'Ideas & Notes';
  h.style.marginTop = '0';
  h.style.textShadow = '0 0 12px rgba(191,72,255,0.35)';
  popup.appendChild(h);

  var ul = document.createElement('ul');
  var li1 = document.createElement('li');
  li1.textContent = 'Add priority filter';
  ul.appendChild(li1);
  var li2 = document.createElement('li');
  li2.textContent = 'Save to localStorage (later)';
  ul.appendChild(li2);
  var li3 = document.createElement('li');
  li3.textContent = 'Animation when adding tasks';
  ul.appendChild(li3);

  popup.appendChild(ul);

  var close = document.createElement('button');
  close.textContent = 'Close';
  close.addEventListener('click', function() { document.body.removeChild(popup); });
  popup.appendChild(close);

  document.body.appendChild(popup);
  setTimeout(function(){
    if (popup && popup.parentNode) {
      document.body.removeChild(popup);
    }
  }, 5000);
}

(function seedDemo() {
  tasks.push({ id: 1, text: 'Watch Brawl Stars events', done: false });
  tasks.push({ id: 2, text: 'Make presentation', done: true });
  update_list_display();
})();

const helloBtn = document.getElementById('hello-btn');
const varsDemo = document.getElementById('vars-demo');
const p2 = document.getElementById('p2');
const p2Btn = document.getElementById('p2-btn');
const styleBox = document.getElementById('style-box');
const bgBtn = document.getElementById('bg-btn');
const fontBtn = document.getElementById('font-btn');
const demoList = document.getElementById('demo-list');
const addItem = document.getElementById('add-item');
const removeItem = document.getElementById('remove-item');
const mouseBox = document.getElementById('mouse-box');
const liveInput = document.getElementById('live-input');
const liveOutput = document.getElementById('live-output');
const c1 = document.getElementById('c1');
const c2 = document.getElementById('c2');
const opPlus = document.getElementById('op-plus');
const opMinus = document.getElementById('op-minus');
const opMul = document.getElementById('op-mul');
const opDiv = document.getElementById('op-div');
const calcResult = document.getElementById('calc-result');
const emailInput = document.getElementById('email');
const validateBtn = document.getElementById('validate');
const valError = document.getElementById('val-error');

if (helloBtn) {
  helloBtn.addEventListener('click', function(){
    console.log('Айсана SE-2428');
    alert('Hello, JavaScript World!');
  });
}

if (varsDemo) {
  varsDemo.addEventListener('click', function(){
    var s = 'Brawl';
    let n = 7;
    const b = true;
    console.log('Типы:', typeof s, typeof n, typeof b);
    console.log('Арифметика:', n+3, n-2, n*2, n/2);
    console.log('Строки:', s + ' ' + 'Stars');
  });
}

if (p2Btn) {
  p2Btn.addEventListener('click', function(){
    p2.textContent = 'Text changed!';
  });
}

if (bgBtn) {
  bgBtn.addEventListener('click', function(){
    styleBox.style.background = 'linear-gradient(90deg,#ff5fb1,#bf48ff)';
    styleBox.style.color = '#1a0018';
  });
}

if (fontBtn) {
  fontBtn.addEventListener('click', function(){
    styleBox.style.fontSize = '19px';
  });
}

if (addItem) {
  addItem.addEventListener('click', function(){
    var li = document.createElement('li');
    li.textContent = 'Item ' + (demoList.children.length + 1);
    demoList.appendChild(li);
  });
}

if (removeItem) {
  removeItem.addEventListener('click', function(){
    if (demoList.lastChild) demoList.removeChild(demoList.lastChild);
  });
}

if (mouseBox) {
  mouseBox.addEventListener('mouseover', function(){
    mouseBox.style.background = '#ff5fb1';
  });
  mouseBox.addEventListener('mouseout', function(){
    mouseBox.style.background = '#3b1652';
  });
}

if (liveInput) {
  liveInput.addEventListener('keyup', function(){
    liveOutput.textContent = liveInput.value;
  });
}

function calc(op){
  var a = parseFloat(c1.value);
  var b2 = parseFloat(c2.value);
  if (isNaN(a) || isNaN(b2)) { calcResult.textContent = '—'; return; }
  if (op === '+') calcResult.textContent = a + b2;
  if (op === '-') calcResult.textContent = a - b2;
  if (op === 'x') calcResult.textContent = a * b2;
  if (op === '/') calcResult.textContent = b2 === 0 ? '∞' : (a / b2);
}

if (opPlus) opPlus.addEventListener('click', function(){ calc('+'); });
if (opMinus) opMinus.addEventListener('click', function(){ calc('-'); });
if (opMul) opMul.addEventListener('click', function(){ calc('x'); });
if (opDiv) opDiv.addEventListener('click', function(){ calc('/'); });

if (validateBtn) {
  validateBtn.addEventListener('click', function(){
    var v = emailInput.value.trim();
    var ok = /.+@.+\..+/.test(v);
    if (!ok) {
      valError.textContent = 'Invalid email';
      valError.style.color = '#ff5fb1';
    } else {
      valError.textContent = 'Valid';
      valError.style.color = '#7bff8a';
    }
  });
}