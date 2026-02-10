document.addEventListener("DOMContentLoaded", () => {
  //select search element
  const search = document.querySelector(".search");
  //SearchCountry Function
  async function searchCountry() {
    const searchInput = document.querySelector("#searchInput").value;
    const resultdiv = document.querySelector("#result");
    if (!searchInput) {
      alert("Enter Country  Name");
      return;
    }
    try{

    const response = await fetch(
      `https://restcountries.com/v3.1/name/${searchInput}`,
    );
    const data = await response.json();
    if (data.status === 404) {
      throw new Error("Country Not  Found");
    }
    const country = data[0];
    //Create HTML Content for the country information
    const currencies = Object.values(country.currencies || {})
      .map((currency) => {
        return `${currency.name} (${currency.symbol})`;
      })
      .join(",");
  

  const languages = Object.values(country.languages || {}).join(",");
  const continents = Object.values(country.continents || {}).join(",");
  const timezones = Object.values(country.timezones || {}).join(",");
  const status = (country.status || {})
  //HTML dynamically insert karna
  resultdiv.innerHTML = 
  `<img src="${country.flags.png}"/>
 <div class='country-info'> 

 <div class='info-item'> 
 <h3>Country Name</h3> 
 <p>${country.name.common} 
 </div> 
 <div class='info-item'> 
 <h3>Capital</h3>
  <p>${country.capital[0] || "N/A"}
   </div>
    <div class='info-item'>
    <h3>Population</h3> <p>${country.population}
     </div> 
     <div class='info-item'>
      <h3>Currencies</h3>
      <p>${currencies || "N/A"} 
      </div> 
      <div class='info-item'> 
      <h3>Region</h3>
       <p>${country.region}
        </div> 
      <div class='info-item'> 
      <h3>Languages</h3> 
      <p>${languages || "N/A"} 
      </div>
      <div class='info-item'> 
      <h3>Continents</h3> 
      <p>${continents || "N/A"} 
      </div>
      <div class='info-item'> 
      <h3>TimeZones</h3> 
      <p>${timezones || "N/A"} 
      </div>
      <div class='info-item'> 
      <h3>Status</h3> 
      <p>${status || "N/A"} 
      </div>
       </div> 
      `;

      resultdiv.classList.remove("hidden");
    }
      catch(error){
alert(error.message);}

      };
search.addEventListener("click",searchCountry);
});