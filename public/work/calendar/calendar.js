function nextItemId() {
  localStorage.nextId = localStorage.nextId ? parseInt(localStorage.nextId) + 1 : 0;
  return 'item' + localStorage.nextId;
}

function lookupItemsForParentId(parentId, callback) {
  if (localStorage[parentId]) {
    var parentIdsToItemIds = localStorage[parentId].split(',');
    var list = [];
    for (var i in parentIdsToItemIds) {
      var itemId = parentIdsToItemIds[i];
      var itemValue = localStorage[itemId];
      list.push({ 'itemId': itemId, 'itemValue': itemValue });
    }
    callback(list);
  }
}

function storeValueForItemId(itemId) {
  var item = document.getElementById(itemId);
  if (item) {
    var parentId = item.parentNode.id;
    localStorage[itemId] = item.value;
    var parentIdsToItemIds = localStorage[parentId] ? localStorage[parentId].split(',') : [];
    if (!parentIdsToItemIds.includes(itemId)) {
      parentIdsToItemIds.push(itemId);
      localStorage[parentId] = parentIdsToItemIds;
    }
  }
}

function removeValueForItemId(itemId) {
  delete localStorage[itemId];
  var item = document.getElementById(itemId);
  if (!item) return;
  var parentId = item.parentNode.id;
  if (localStorage[parentId]) {
    var parentIdsToItemIds = localStorage[parentId].split(',');
    parentIdsToItemIds = parentIdsToItemIds.filter(id => id !== itemId);
    if (parentIdsToItemIds.length) localStorage[parentId] = parentIdsToItemIds;
    else delete localStorage[parentId];
  }
}

var todayDate;
var firstDate;
var lastDate;
var calendarTableElement;
var THEME_KEY = 'rk-theme';
var itemPaddingBottom = (navigator.userAgent.indexOf('Firefox') != -1) ? 2 : 0;
var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
var weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function idForDate(date) {
  return date.getMonth() + '_' + date.getDate() + '_' + date.getFullYear();
}

function recalculateHeight(itemId) {
  var item = document.getElementById(itemId);
  if (!item) return;
  item.style.height = '0px';
  item.style.height = item.scrollHeight + itemPaddingBottom + 'px';
}

function keydownHandler() {
  recalculateHeight(this.id);
  if (this.storeTimeout) clearTimeout(this.storeTimeout);
  this.storeTimeout = setTimeout(() => storeValueForItemId(this.id), 100);
}

function checkItem() {
  if (this.value.length === 0) {
    removeValueForItemId(this.id);
    this.parentNode.removeChild(this);
  }
}

function generateItem(parentId, itemId) {
  var item = document.createElement('textarea');
  var parent = document.getElementById(parentId);
  if (!parent) return;
  parent.appendChild(item);
  item.id = itemId;
  item.onkeyup = keydownHandler;
  item.onblur = checkItem;
  item.spellcheck = false;
  return item;
}

document.onclick = function (e) {
  var parentId = e.target.id;
  if (parentId.indexOf('_') === -1) return;
  var item = generateItem(parentId, nextItemId());
  recalculateHeight(item.id);
  storeValueForItemId(item.id);
  item.focus();
}

function generateDay(day, date) {
  var isShaded = (date.getMonth() % 2);
  var isToday = (date.getDate() === todayDate.getDate() && date.getMonth() === todayDate.getMonth() && date.getFullYear() === todayDate.getFullYear());
  if (isShaded) day.className += ' shaded';
  if (isToday) day.className += ' today';
  day.id = idForDate(date);
  var weekdayName = weekdays[(date.getDay() + 6) % 7];
  day.innerHTML = '<span>' + date.getDate() + '</span><br><span class="weekday-name">' + weekdayName + '</span>';
  lookupItemsForParentId(day.id, function (items) {
    for (var i in items) {
      var item = generateItem(day.id, items[i].itemId);
      item.value = items[i].itemValue;
      recalculateHeight(item.id);
    }
  });
}

function getWeekNumber(date) {
  var tempDate = new Date(date.getTime());
  tempDate.setHours(0, 0, 0, 0);
  tempDate.setDate(tempDate.getDate() + 3 - ((tempDate.getDay() + 6) % 7));
  var week1 = new Date(tempDate.getFullYear(), 0, 4);
  return 1 + Math.round(((tempDate - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7);
}

function prependWeek() {
  var week = calendarTableElement.insertRow(0);

  // Calculate the new firstDate (subtract 7 days)
  firstDate.setDate(firstDate.getDate() - 7);

  var tempDate = new Date(firstDate);
  var monthName = '';

  // Add week number cell at the start of the row
  var weekNumberCell = week.insertCell(-1);
  var weekNumber = getWeekNumber(tempDate);
  weekNumberCell.className = 'week-number';
  weekNumberCell.innerHTML = 'W' + weekNumber;

  // Insert days Monday -> Sunday
  for (var i = 0; i < 7; i++) {
    var day = week.insertCell(-1);
    generateDay(day, tempDate);

    if (tempDate.getDate() === 1) {
      monthName = months[tempDate.getMonth()] + '<br />' + tempDate.getFullYear();
    }

    tempDate.setDate(tempDate.getDate() + 1);
  }

  // Extra column on the right for month name
  var extra = week.insertCell(-1);
  extra.className = 'extra';
  extra.innerHTML = monthName;
}

function appendWeek() {
  var week = calendarTableElement.insertRow(-1);

  // Set tempDate to lastDate + 1 day
  var tempDate = new Date(lastDate);
  tempDate.setDate(tempDate.getDate() + 1);

  // Update lastDate to tempDate (Monday of this new week)
  lastDate = new Date(tempDate);

  var monthName = '';

  // Add week number cell at the start of the row
  var weekNumberCell = week.insertCell(-1);
  var weekNumber = getWeekNumber(lastDate);
  weekNumberCell.className = 'week-number';
  weekNumberCell.innerHTML = 'W' + weekNumber;

  // Insert days Monday -> Sunday
  for (var i = 0; i < 7; i++) {
    var day = week.insertCell(-1);
    generateDay(day, tempDate);

    if (tempDate.getDate() === 1) {
      monthName = months[tempDate.getMonth()] + '<br />' + tempDate.getFullYear();
    }

    tempDate.setDate(tempDate.getDate() + 1);
  }

  // Move lastDate to the end of this week
  lastDate = new Date(tempDate);
  lastDate.setDate(tempDate.getDate() - 1);

  // Extra column on the right for month name
  var extra = week.insertCell(-1);
  extra.className = 'extra';
  extra.innerHTML = monthName;
}


function scrollPositionForElement(element) {
  var clientHeight = element.clientHeight;
  var y = element.offsetTop;
  while (element.offsetParent && element.offsetParent !== document.body) {
    element = element.offsetParent;
    y += element.offsetTop;
  }
  return y - (window.innerHeight - clientHeight) / 2;
}

function scrollToToday() {
  window.scrollTo(0, scrollPositionForElement(document.getElementById(idForDate(todayDate))));
}

var startTime;
var startY;
var goalY;

function curve(x) {
  return (x < 0.5) ? (4 * x * x * x) : (1 - 4 * (1 - x) * (1 - x) * (1 - x));
}

function scrollAnimation() {
  var percent = (new Date() - startTime) / 1000;
  if (percent > 1) window.scrollTo(0, goalY);
  else {
    window.scrollTo(0, Math.round(startY + (goalY - startY) * curve(percent)));
    setTimeout(scrollAnimation, 10);
  }
}

function documentScrollTop() {
  return Math.max(document.body.scrollTop, document.documentElement.scrollTop);
}

function documentScrollHeight() {
  return Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
}

function smoothScrollToToday() {
  goalY = scrollPositionForElement(document.getElementById(idForDate(todayDate)));
  startY = documentScrollTop();
  startTime = new Date();
  if (goalY !== startY) setTimeout(scrollAnimation, 10);
}

function poll() {
  if (documentScrollTop() < 200) {
    var oldScrollHeight = documentScrollHeight();
    for (var i = 0; i < 8; i++) prependWeek();
    window.scrollBy(0, documentScrollHeight() - oldScrollHeight);
  } else if (documentScrollTop() > documentScrollHeight() - window.innerHeight - 200) {
    for (var i = 0; i < 8; i++) appendWeek();
  }
  var newTodayDate = new Date();
  if (newTodayDate.getDate() !== todayDate.getDate() || newTodayDate.getMonth() !== todayDate.getMonth() || newTodayDate.getFullYear() !== todayDate.getFullYear()) {
    var todayElement = document.getElementById(idForDate(todayDate));
    if (todayElement) todayElement.className = todayElement.className.replace('today', '');
    todayDate = newTodayDate;
    todayElement = document.getElementById(idForDate(todayDate));
    if (todayElement) todayElement.className += ' today';
  }
}

function loadCalendarAroundDate(seedDate) {
  calendarTableElement.innerHTML = '';
  firstDate = new Date(seedDate);
  while (firstDate.getDay() !== 1) firstDate.setDate(firstDate.getDate() - 1);
  lastDate = new Date(firstDate);
  lastDate.setDate(firstDate.getDate() - 1);
  appendWeek();
  while (documentScrollHeight() <= window.innerHeight) {
    prependWeek();
    appendWeek();
  }
  setTimeout(scrollToToday, 50);
}

window.onload = function () {
  calendarTableElement = document.getElementById('calendar');
  todayDate = new Date();
  applyTheme(localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light');
  loadCalendarAroundDate(todayDate);
  setInterval(poll, 100);
}



document.write('<div id="header">\
  <a class="button left-button" onclick="window.location.href=\'/\'">Home</a>\
  <a class="button" href="javascript:toggleTheme()" id="theme-toggle-calendar">Dark mode</a>\
  <a class="button" href="javascript:smoothScrollToToday()">Scroll to today</a>\
  <a class="button" href="javascript:showHelp()">Help</a>\
</div>');

document.write('<table id="calendar"></table>');
document.write('<div id="help"><div><ul><li>Click on a day to add a note</li><li>To delete a note, delete its text</li><li>Use the scroll wheel to move forward or backward in time</li></ul><a class="button" href="javascript:hideHelp()">Close</a></div></div>');

function showHelp() { document.getElementById('help').style.display = 'block'; }
function hideHelp() { document.getElementById('help').style.display = 'none'; }

function applyTheme(theme) {
  var isDark = theme === 'dark';
  document.body.classList.toggle('dark-theme', isDark);
  var toggleButton = document.getElementById('theme-toggle-calendar');
  if (toggleButton) {
    toggleButton.innerText = isDark ? 'Light mode' : 'Dark mode';
  }
}

function toggleTheme() {
  var newTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, newTheme);
  applyTheme(newTheme);
}
