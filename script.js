  function getGroup(id) {
    if (id >= 1 && id <= 4)  return 1;
    if (id >= 5 && id <= 8)  return 2;
    if (id >= 9 && id <= 12) return 3;
  }

  let draggedId = null;

  const pool = document.getElementById("pool");

  for (let id = 1; id <= 12; id++) {
    const group = getGroup(id);

    const box       = document.createElement("div");
    box.id          = "box-" + id;
    box.className   = "box group-" + group;
    box.textContent = id;
    box.draggable   = true;

    box.ondragstart = function(e) { onBoxDragStart(e, id); };
    box.ondragend   = function(e) { onBoxDragEnd(e, id);   };

    pool.appendChild(box);
  }

  for (var z = 1; z <= 3; z++) {
    var zone = document.getElementById("zone-" + z);

    zone.ondragover = (function(zoneNum) {
      return function(e) { onZoneDragOver(e, zoneNum); };
    })(z);

    zone.ondragleave = function(e) { onZoneDragLeave(e); };

    zone.ondrop = (function(zoneNum) {
      return function(e) { onZoneDrop(e, zoneNum); };
    })(z);
  }

  function onBoxDragStart(event, id) {
    draggedId = id;
    event.dataTransfer.setData("text/plain", id);
    event.dataTransfer.effectAllowed = "move";

    setTimeout(function() {
      document.getElementById("box-" + id).classList.add("dragging");
    }, 0);
  }

  function onBoxDragEnd(event, id) {
    document.getElementById("box-" + id).classList.remove("dragging");
    draggedId = null;

    for (var z = 1; z <= 3; z++) {
      document.getElementById("zone-" + z).classList.remove("over-valid", "over-invalid");
    }
  }

  function onZoneDragOver(event, zoneNumber) {
    event.preventDefault();
    var zone  = document.getElementById("zone-" + zoneNumber);
    var valid = (getGroup(draggedId) === zoneNumber);

    zone.classList.toggle("over-valid",   valid);
    zone.classList.toggle("over-invalid", !valid);

    event.dataTransfer.dropEffect = valid ? "move" : "none";
  }

  function onZoneDragLeave(event) {
    var zone = event.currentTarget;
    if (!zone.contains(event.relatedTarget)) {
      zone.classList.remove("over-valid", "over-invalid");
    }
  }

  function onZoneDrop(event, zoneNumber) {
    event.preventDefault();

    var id   = parseInt(event.dataTransfer.getData("text/plain"));
    var zone = document.getElementById("zone-" + zoneNumber);
    zone.classList.remove("over-valid", "over-invalid");

    if (getGroup(id) !== zoneNumber) {
      zone.classList.add("shake");
      zone.addEventListener("animationend", function() {
        zone.classList.remove("shake");
      }, { once: true });

      showMsg("Box " + id + " does NOT belong to Zone " + ["","A","B","C"][zoneNumber] + "!");
      return;
    }

    var box = document.getElementById("box-" + id);
    if (box) {
      document.getElementById("zone-" + zoneNumber + "-items").appendChild(box);
      box.classList.remove("dragging");
    }

    showMsg("");
  }

function showMsg(text) {
    var msg = document.getElementById("msg");
    msg.textContent = text;
  }