const uri = '/icecream';
let iceCreams = [];

async function request(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) {
        const detail = await response.text();
        throw new Error(detail || `Request failed with status ${response.status}.`);
    }
    return response;
}

function showMessage(message) {
    document.getElementById('message').textContent = message;
}

async function getItems() {
    try {
        const response = await request(uri);
        iceCreams = await response.json();
        displayItems(iceCreams);
        showMessage('');
    } catch (error) {
        showMessage(`Unable to load flavors: ${error.message}`);
    }
}

async function addItem(event) {
    event.preventDefault();
    const nameInput = document.getElementById('add-name');
    const item = {
        name: nameInput.value.trim(),
        isDairyFree: document.getElementById('add-isDairyFree').checked
    };

    try {
        await request(uri, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item)
        });
        nameInput.value = '';
        document.getElementById('add-isDairyFree').checked = false;
        await getItems();
    } catch (error) {
        showMessage(`Unable to add flavor: ${error.message}`);
    }
}

async function deleteItem(id) {
    try {
        await request(`${uri}/${id}`, { method: 'DELETE' });
        await getItems();
    } catch (error) {
        showMessage(`Unable to delete flavor: ${error.message}`);
    }
}

function displayEditForm(id) {
    const item = iceCreams.find(flavor => flavor.id === id);
    if (!item) {
        showMessage('That flavor is no longer on the menu. Refresh the list and try again.');
        return;
    }

    document.getElementById('edit-name').value = item.name;
    document.getElementById('edit-id').value = item.id;
    document.getElementById('edit-isDairyFree').checked = item.isDairyFree;
    document.getElementById('editForm').hidden = false;
    document.getElementById('edit-name').focus();
}

async function updateItem(event) {
    event.preventDefault();
    const id = Number(document.getElementById('edit-id').value);
    const item = {
        id,
        name: document.getElementById('edit-name').value.trim(),
        isDairyFree: document.getElementById('edit-isDairyFree').checked
    };

    try {
        await request(`${uri}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item)
        });
        closeInput();
        await getItems();
    } catch (error) {
        showMessage(`Unable to update flavor: ${error.message}`);
    }
}

function closeInput() {
    document.getElementById('editForm').hidden = true;
}

function displayItems(data) {
    const grid = document.getElementById('ice-creams');
    grid.replaceChildren();

    const count = data.length;
    document.getElementById('counter').textContent =
        `${count} ${count === 1 ? 'טעם' : 'טעמים'} בתפריט`;

    if (count === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.textContent = 'התפריט עדיין ריק. הוסיפו את הגלידה הראשונה שלכם!';
        grid.appendChild(empty);
        iceCreams = data;
        return;
    }

    const colors = ['#ef7699', '#f4b26d', '#9bd5b4', '#a894c4', '#f3d36f', '#91b6dc'];
    const splashes = ['#ffe3ec', '#fff0d7', '#dff4e8', '#ede7f7', '#fff6ce', '#deefff'];

    for (const item of data) {
        const card = document.createElement('article');
        card.className = 'flavor-card';

        const art = document.createElement('div');
        art.className = 'flavor-art';
        art.style.setProperty('--card-color', colors[item.id % colors.length]);
        art.style.setProperty('--card-splash', splashes[item.id % splashes.length]);

        const scoop = document.createElement('span');
        scoop.className = 'flavor-scoop';
        const cone = document.createElement('span');
        cone.className = 'flavor-cone';
        art.append(scoop, cone);

        const details = document.createElement('div');
        details.className = 'flavor-details';

        const name = document.createElement('h3');
        name.className = 'flavor-name';
        name.textContent = item.name;

        const badge = document.createElement('span');
        badge.className = item.isDairyFree
            ? 'dairy-badge'
            : 'dairy-badge regular-badge';
        badge.textContent = item.isDairyFree ? 'ללא מוצרי חלב' : 'גלידה עם חלב';

        const actions = document.createElement('div');
        actions.className = 'card-actions';
        const editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.textContent = 'עריכה';
        editButton.addEventListener('click', () => displayEditForm(item.id));

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'secondary';
        deleteButton.textContent = 'מחיקה';
        deleteButton.addEventListener('click', () => deleteItem(item.id));

        actions.append(editButton, deleteButton);
        details.append(name, badge, actions);
        card.append(art, details);
        grid.appendChild(card);
    }

    iceCreams = data;
}

document.getElementById('add-form').addEventListener('submit', addItem);
document.getElementById('edit-form').addEventListener('submit', updateItem);
document.getElementById('close-edit').addEventListener('click', closeInput);
getItems();
