const API_URL = 'https://api-baohuantran.onrender.com';

// MAIN 
const wmbcURL = "https://wmbc.umbc.edu/";
const linkText = "WMBC"
const aboutText = `Hello! My name Bao-Huan Tran. I am a Vietnamese American born and raised in Silver Spring, Maryland. I am majoring in Computer Science at the University of Maryland Baltimore County. I have a passion for programming and game development. Outside of academics I work at my schools radio station <a href='${wmbcURL}' target='_blank'>${linkText}</a> as the events manager. I enjoy playing video games, watching anime, listening to music, and going to concerts. I listen to a variety of music genres but some of my favorites are Shoegaze, Math Rock, Punk, Jazz and Jazz Fusion. I also enjoy going to the gym and playing and watching sports.`;
document.getElementById("aboutText").innerHTML = aboutText;

// lastfm: current listening image refresh 
setInterval(() => {
  document.querySelector('.lastfm img').src = 
    'https://lastfm-recently-played.vercel.app/api?user=ba0o0o&count=1&width=500&height=1000' + Date.now();
}, 10000); // updates every 30 seconds

// Pokemon
const pokemons = ['images/pokemon/infernape.gif', 'images/pokemon/turtwig.gif','images/pokemon/riolu.gif',
  'images/pokemon/garchomp.gif','images/pokemon/umbreon.gif','images/pokemon/wooper.gif',
'images/pokemon/gliscor.gif','images/pokemon/gardevoir.gif','images/pokemon/luxio.gif','images/pokemon/giratina.gif'];

const shinyPokemons = ['images/shiny-pokemon/infernape.gif', 'images/shiny-pokemon/turtwig.gif','images/shiny-pokemon/riolu.gif',
  'images/shiny-pokemon/garchomp.gif','images/shiny-pokemon/umbreon.gif','images/shiny-pokemon/wooper.gif',
'images/shiny-pokemon/gliscor.gif','images/shiny-pokemon/gardevoir.gif','images/shiny-pokemon/luxio.gif','images/shiny-pokemon/giratina.gif'];

var currentIndex = 0;
let numOfShiny = 0;
function nextPokemon() {
  var shinyNum = Math.floor(Math.random()* 10);
  currentIndex = (currentIndex + 1) % pokemons.length;
  if(shinyNum == 8){
    numOfShiny++;
    document.getElementById('pokemon-header').style.fontSize ="larger";
    document.getElementById('pokemon-header').style.color = "yellow";
    document.getElementById('pokemon-footer').innerText = "Shiny Pokemon: " + numOfShiny;
    document.getElementById('pokemon-footer').style.color = "white";
    document.getElementById('pokemon-img').src = shinyPokemons[currentIndex];
    document.getElementById('pokemon-header').innerText = "SHINY !!!";
    if (currentIndex == 3){
      document.getElementById('pokemon-header').innerText = "SHINY !!! (yes this is the shiny lol)";
      document.getElementById('pokemon-header').style.fontSize ="80%";
    }
  }
  else{
    document.getElementById('pokemon-img').src = pokemons[currentIndex];
    document.getElementById('pokemon-header').innerText = "Click Me ⇩";
    document.getElementById('pokemon-header').style.color = "white";
    document.getElementById('pokemon-header').style.fontSize ="larger";
  }
}

loadComments();
loadProject();
loadExperience();
getNumberOfListens();
getTopArtist();
const intervalId = setInterval(getNumberOfListens(), 1500);

/*
FUNCTIONS
*/

async function loadProject(){
  const container = document.querySelector(".project-grid");
  const response = await fetch("js/json-assets/projects.json");
  if (!response.ok) {
    container.textContent = "Couldn't load projects.";
    return;
  }
  
  const projects = await response.json();

  container.innerHTML = projects.map(p => `
    <div class="project-card">
      <img class= "${p.image.class}" src=${p.image.src}>
      <div class="prose">
          <h3>${p.name}</h3>
          <ul>
            ${p.skills.map(skill => `<li>${skill}</li>`).join("")}
          </ul>
          <p>${p.description}</p>
        </div>
       <div class="btn-group">
          ${p.buttons.map(b => buttonTypeHTML(b)).join("")}
        </div>
    </div>
  `).join("");
}
function buttonTypeHTML(b){
  if (!b.type){
    return "";
  } 
  else if (b.type === 'icon'){
    return `<a href=${b.href} target="_blank">
                <i class="${b.icon}"></i>
              </a>`;
            }
  else{
    return `<div class="btn">
              <a href=${b.href} target="_blank">
                ${b.text}
              </a>
            </div>`;
            
  }
}

async function loadExperience(){
  const container = document.querySelector(".experience-container");
  const response = await fetch("js/json-assets/experience.json");

  if (!response.ok) {
    container.textContent = "Couldn't load expereince.";
    return;
  }

  const experience = await response.json();

  const langContainer = document.querySelector(".programming-langs .menu.menu-horizontal");
  langContainer.innerHTML = experience.langs.map(l=> `
    <li> 
        <a class="tooltip tooltip-top" data-tip="${l.name}">
            <img class="${l.class}" alt="${l.name}" src="${l.image}">
        </a>
    </li>
    `
  ).join("");

  const toolContainer = document.querySelector(".tools .menu.menu-horizontal");
  toolContainer.innerHTML = experience.tools.map(l=> `
    <li> 
        <a class="tooltip tooltip-top" data-tip="${l.name}">
            <img class="${l.class}" alt="${l.name}" src="${l.image}">
        </a>
    </li>
    `
  ).join("");

  const infoContainer = document.querySelector(".experience-info .grid");
  infoContainer.innerHTML = experience.info.map(i=> `
    <div class="grid-card">
      <div class="prose">
          <img src="${i.image}">
          <span>${i.role}</span>
          <h3>@ ${i.company}</h3>
          <h4>${i.date}</h4>
          ${i.description.map(d=>
            `<p>• ${d}</p>`
          ).join("")}
      </div>
    </div>`).join("");
}

// Menu Icon
const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

menuIcon.onclick = () =>{
  navLinks.classList.toggle('active');
}

/*
EVENT LISTENERS
*/

// Contacts
document.getElementById('contact-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = document.getElementById('email-input').value;

  try{
    const response = await fetch(`${API_URL}/contact`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body:  JSON.stringify({email})
    });

    const data = await response.json();
    alert(data.message);
    document.getElementById('email-input').value = '';
  }catch(error){
    console.error('Error:', error);
    alert('Something went wrong. Please try again.');
  }
});

// Comments

//Comment POST 
document.getElementById('comments-form').addEventListener('submit', async(e) => {
  e.preventDefault();

  const name = document.getElementById('name-input').value;
  const message = document.getElementById('message-input').value;
  try{
    const response = await fetch(`${API_URL}/comment`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({name, message})
    })

    const data = await response.json();
    alert(data.message);
    document.getElementById('name-input').value = '';
    document.getElementById('message-input').value = '';
    loadComments();
  }catch(error){
    console.error('Error:', error);
    alert('Something went wrong. Please try again.');
  }

});

// Comment GET
let currentPage = 1;

async function loadComments(page = 1){
  const loadingSections = document.querySelector('.comment-section');
  loadingSections.innerHTML = '<h2> loading comments </h2>'.join();
  try{
    console.log('loading comments...');
    const response = await fetch(`${API_URL}/comment?page=${page}`);
    
    const data = await response.json();

    console.log('Comments:', data)

    const commentSection = document.querySelector('.comment-section ul');
    commentSection.innerHTML = '';


    data.comments.forEach(comment => {
      const date = new Date(comment.timestamp).toLocaleString();
      const li = document.createElement('li');
      li.innerHTML += 
      `<li>
          <div class="prose">
            <div class="comment">
              <div class="comment-header">
                <h2></h2>
                <p></p>
              </div>
              <h4></h4>
            </div>
          </div>
        </li>`;

        li.querySelector('h2').textContent = comment.name;
        li.querySelector('p').textContent = date;
        li.querySelector('h4').textContent = comment.message;

        commentSection.append(li);
    });
    // update pagination buttons
    document.getElementById('page-info').textContent = `Page ${data.currentPage} of ${data.totalPages}`;
    document.getElementById('prev-btn').disabled = page === 1;
    document.getElementById('next-btn').disabled = page === data.totalPages;
    currentPage = page;

  } catch(error){
    console.error('Error loading comments:', error);
  }
}
document.getElementById('prev-btn').addEventListener('click', () => loadComments(currentPage - 1));
document.getElementById('next-btn').addEventListener('click', () => loadComments(currentPage + 1));

loadComments();

let listenTick = null;
function initListenTick() {
  const tickEl = document.querySelector(".scrobble-stats .tick");
  if (tickEl && window.Tick && !listenTick) {
    listenTick = Tick.DOM.create(tickEl);
  }
}

/* Listen Brainz */

async function getNumberOfListens(){
  try{
    const response = await fetch('https://api.listenbrainz.org/1/user/ba0w/listen-count');
    if (!response.ok){
      throw new Error(`HTTP error! status:${response.status}`);
    }
    const data = await response.json();
    const section = document.querySelector(".scrobble-stats .listen-count");

    if (!section){
      return;
    }
    
    section.textContent = `${data.payload.count}`;

  } catch (error) {
    console.error('Fetch error:', error);
  }
}

async function getTopArtist(){
  let imageURL = "";
  try{
    const response = await fetch('https://api.listenbrainz.org/1/stats/user/ba0w/artists?range=this_week');
    if (!response.ok){
      throw new Error(`HTTP error! status:${response.status}`);
    }
    // 204 No Content has an empty body
    const data = response.status === 204 ? null : await response.json();

    const artists = data?.payload?.artists;
    const topArtist= data?.payload?.artists?.[0];
    const mbid = topArtist?.artist_mbid;

    const headerSection = document.querySelector(".top-artist");
    const footerSection = document.querySelector(".artist-footer");

    if (!headerSection || !footerSection){
      return;
    }
    
    if (mbid) {
          try {
            const wdImage = await getWikidataImageFromMbid(mbid);
            if (wdImage) {
              imageUrl = wdImage;
            }
          } catch (err) {
            console.error("Wikidata image error:", err);
          }
        }

      const wrapper = document.createElement("div");
      wrapper.id = "artist-header";
      wrapper.className = "prose";

      const link = document.createElement("a");
      link.className = "tooltip";
      link.dataset.tip = topArtist.artist_name ?? "No stats yet";

      const img = document.createElement("img");
      img.className = "susquatch-img";
      img.alt = topArtist.artist_name ?? "No stats yet";
      img.src = imageUrl;

      link.appendChild(img);
      wrapper.appendChild(link);
      headerSection.replaceChildren(wrapper);

      footerSection.innerHTML=`<p style="color: white"># of Listen: ${topArtist.listen_count}</p>`;
    } catch (error) {
      console.error('Fetch error:', error);
    }
}
async function getArtistRelations(mbid){
  if (!mbid) return [];

  // 1. Get MusicBrainz relations for the artist MBID
  const mbRes = await fetch(
    `https://musicbrainz.org/ws/2/artist/${encodeURIComponent(mbid)}?inc=url-rels&fmt=json`
  );
  if (!mbRes.ok) return [];

  const mbData = await mbRes.json();
  return mbData?.relations ?? []; 
}
async function getWikidataImageFromMbid(mbid) {
  if (!mbid) return null;

  const relations = await getArtistRelations(mbid);

  // Find the Wikidata relation and extract the Q-ID (e.g. "Q139037843")
  const wdUrl = relations.find((r) => r.type === "wikidata")?.url?.resource;
  const qid = wdUrl?.match(/\/(Q\d+)$/)?.[1];
  if (!qid) return null;

  // 2. Fetch the entity's claims from Wikidata (origin=* is required for browser CORS)
  const wdApi = new URL("https://www.wikidata.org/w/api.php");
  wdApi.search = new URLSearchParams({
    action: "wbgetentities",
    ids: qid,
    props: "claims",
    format: "json",
    origin: "*",
  }).toString();

  const wdRes = await fetch(wdApi);
  if (!wdRes.ok) return null;

  const wdData = await wdRes.json();
  const claims = wdData?.entities?.[qid]?.claims ?? {};

  // Prefer P18 (image), fall back to P154 (logo image) if present
  const filename =
    claims.P18?.[0]?.mainsnak?.datavalue?.value ??
    claims.P154?.[0]?.mainsnak?.datavalue?.value ??
    null;

  if (!filename) return null;

  // 3. Turn the Commons filename into a direct, resized image URL
  const normalized = filename.replace(/ /g, "_");
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(normalized)}?width=400`;
}