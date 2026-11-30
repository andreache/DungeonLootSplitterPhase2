
// Dungeon Loot Splitter - Phase 2

// Store all loot items in one array
const Loot = [];

const LootName = document.getElementById("lootName");
const LootValue = document.getElementById("lootValue");
const Quantity = document.getElementById("quantity");
const AddLootButton = document.getElementById("addLootButton");
const ValidationMessage = document.getElementById("validationMessage");

const LootRows = document.getElementById("lootRows");
const LootTable = document.getElementById("lootTable");
const NoLootMessage = document.getElementById("noLootMessage");
const TotalRow = document.getElementById("totalRow");
const TotalValue = document.getElementById("totalValue");

const PartySize = document.getElementById("partySize");
const SplitLootButton = document.getElementById("splitLootButton");
const SplitMessage = document.getElementById("splitMessage");
const SplitResults = document.getElementById("splitResults");
const SplitTotal = document.getElementById("splitTotal");
const LootPerMember = document.getElementById("lootPerMember");

function addLoot()
{
    const name = LootName.value.trim();
    const valueInput = LootValue.value;
    const value = Number(valueInput);
    const quantity = Number(Quantity.value);

    // Validate inputs before changing the array
    if (name === "")
    {
        ValidationMessage.textContent = "Please enter a loot name.";
    }
    else if (valueInput === "" || !Number.isFinite(value) || value < 0)
    {
        ValidationMessage.textContent = "Please enter a valid loot value.";
    }
    else if (!Number.isInteger(quantity) || quantity < 1)
    {
        ValidationMessage.textContent = "Please enter a valid quantity.";
    }
    else
    {
        ValidationMessage.textContent = "";

        Loot.push({ name: name, value: value, quantity: quantity });

        LootName.value = "";
        LootValue.value = "";
        Quantity.value = "";

        updateUI();
    }
}

function removeLoot(index)
{
    Loot.splice(index, 1);
    updateUI();
}

function updateUI()
{
    let total = 0;

    // Calculate the total using value and quantity
    for (let i = 0; i < Loot.length; i++)
    {
        total += Loot[i].value * Loot[i].quantity;
    }

    // Rebuild the list using the current array
    LootRows.innerHTML = "";

    for (let i = 0; i < Loot.length; i++)
    {
        let row = document.createElement("div");
        row.className = "loot-row";

        let nameCell = document.createElement("div");
        nameCell.className = "loot-cell";
        nameCell.textContent = Loot[i].name;

        let valueCell = document.createElement("div");
        valueCell.className = "loot-cell";
        valueCell.textContent = "$" + Loot[i].value.toFixed(2);

        let quantityCell = document.createElement("div");
        quantityCell.className = "loot-cell";
        quantityCell.textContent = Loot[i].quantity;

        let actionCell = document.createElement("div");
        actionCell.className = "loot-cell loot-actions";

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.type = "button";
        removeBtn.setAttribute("aria-label", "Remove " + Loot[i].name);

        removeBtn.addEventListener("click", function()
        {
            removeLoot(i);
        });

        actionCell.appendChild(removeBtn);

        row.appendChild(nameCell);
        row.appendChild(valueCell);
        row.appendChild(quantityCell);
        row.appendChild(actionCell);

        LootRows.appendChild(row);
    }

    TotalValue.textContent = total.toFixed(2);
    SplitTotal.textContent = total.toFixed(2);

    const party = Number(PartySize.value);

    // Control visibility based on the current data
    if (Loot.length === 0)
    {
        NoLootMessage.classList.remove("hidden");
        LootTable.classList.add("hidden");
        TotalRow.classList.add("hidden");
        SplitResults.classList.add("hidden");
        SplitLootButton.disabled = true;
        SplitMessage.textContent = "";
    }
    else
    {
        NoLootMessage.classList.add("hidden");
        LootTable.classList.remove("hidden");
        TotalRow.classList.remove("hidden");

        // Loot can be added even if the party size is invalid
        if (!Number.isInteger(party) || party < 1)
        {
            SplitResults.classList.add("hidden");
            SplitLootButton.disabled = true;
            SplitMessage.textContent = "Please enter a valid party size.";
        }
        else
        {
            const split = total / party;

            LootPerMember.textContent = split.toFixed(2);
            SplitResults.classList.remove("hidden");
            SplitLootButton.disabled = false;
            SplitMessage.textContent = "";
        }
    }
}

// Update the interface after each user action
AddLootButton.addEventListener("click", addLoot);
SplitLootButton.addEventListener("click", updateUI);
PartySize.addEventListener("input", updateUI);

// Set the initial empty state
updateUI();
