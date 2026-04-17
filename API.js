fetch("https://teslaapi-3.onrender.com/parts")
  .then(res => res.json())
  .then(carParts => {
    const list = document.getElementById("carPartsList");
    const secondlist = document.getElementById("carParts");
    list.innerHTML = ""; 
    secondlist.innerHTML = ""; 

    const modelToShow = "Model X";

    carParts
    .filter(part => part.model === modelToShow)
    .forEach(part => {
    
      const div = document.createElement("div");
      div.className = "car-part";

      const img = document.createElement("img");
      img.src = part.url;
      img.width = 100;

  
      const h3 = document.createElement("h3");
      h3.textContent = part.name;

      const p1 = document.createElement("p");
      p1.textContent = `Year: $${part.year}`;

      const p = document.createElement("p");
      p.textContent = `Price: $${part.cost}`;

      const stockP = document.createElement("p");
      stockP.textContent = `Stock: ${part.stock}`;

      div.appendChild(img);
      div.appendChild(h3);
      div.appendChild(p);
      div.appendChild(p1);
      div.appendChild(stockP);

 
      if (part.year >= 2016 && part.year <= 2020) {
        list.appendChild(div);
      }

      else if (part.year >= 2021 && part.year <= 2026) {
       secondlist.appendChild(div);
      }
    });
  })
  .catch(err => console.error(err));