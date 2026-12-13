import cauculate, { default as check } from "./algorithm.js";

const subtitle = document.getElementById('subtitle')
const main_title = document.getElementById('mainTitle')
const link = document.getElementById('result')
const states_on_map = [];
const highlighted_state = [];
// const state_display_original = {color: '#0c2355', fillColor: '#b5ccff'};
const state_display_original = {color: '#0c235500', fillColor: '#b5ccff00'};

link.addEventListener('click', (e) => {
    e.preventDefault()
    if(link.href != '#'){
        window.open(link.href, '_blank')
        // console.log(link.href)
    }
})

async function load_geojson(){
    let response = await fetch("./gz_2010_us_040_00_500k.json");

    if (!response.ok) return null;

    let data = response.json();
    return data
}
function set_state_highlight(state_nameeee) {
    if(!states_on_map) return
    const HIGHLIGH_STYLE = {color: '#0c235500', fillColor: '#002651'};

    const state_set_style = (state_el, style) => {
        if(state_el[1].multipolygon) {
            state_el[0].map((ss) => {
                ss.setStyle(style)
            })
        } else {
            state_el[0].setStyle(style)
        }
    }

    //clear all highlight
    if(highlighted_state) {
        highlighted_state.map((st) => {
            state_set_style(st, state_display_original)
        })
    }
    //add highlight
    if(state_nameeee) {
        const state_for_highlight = states_on_map.find((i) => i[1].state_name == state_nameeee)
        state_set_style(state_for_highlight, HIGHLIGH_STYLE)
        highlighted_state.push(state_for_highlight)
        console.log(state_for_highlight)
    }
    
}
function onMapClick(e) {
    const clicked_point = [round(e.latlng.lat, 4), round(e.latlng.lng, 4)];
    // popup
    //     .setLatLng(e.latlng)
    //     .setContent("You clicked the map at " + e.latlng.toString())
    //     .openOn(map);
    console.log('clicked at: ', [round(e.latlng.lat, 4), round(e.latlng.lng, 4)])
    subtitle.textContent = `position: ${round(e.latlng.lat, 4)}, ${round(e.latlng.lng, 4)}`
    // console.log(processed_json)

    // var forcheck = processed_json[4]

    // var a = cauculate(clicked_point, forcheck[2])
    console.log(processed_json)
    let b = processed_json.map((i) => {
        let point_in = false;
        switch(i[1]) {
            case true:
                point_in = i[2].find(v => cauculate(clicked_point, v))
                break;
            case false:
                point_in = cauculate(clicked_point, i[2])
                break;
            default:
                throw new Error('ERROR!', i)
        }
        if (point_in) {
            return i[0]
        } else return false
    }).filter(Boolean)[0]
    console.log(b)
    main_title.textContent = `You clicked at ${b?b:'outside of USA'}`
    link.innerHTML = `${b?`<strong>${b}</strong> on Wikipedia`:'Click on a state of USA'}`
    if(b) {
        link.href = `https://en.wikipedia.org/wiki/${b.replace(/ /g, '_')}` 
    } else {
        link.href = '#'
    }
    set_state_highlight(b)
}
function round(float_number, digits){
    return parseFloat(parseFloat(float_number).toFixed(digits))
}

const map_json = await load_geojson();
let processed_json = null;
// let maximum_x_value_in_whole_us_map = null;

if(map_json) {
    processed_json = map_json.features.map((v) => {
        let coords = v.geometry.coordinates.flat();
        let multi_polygon = false
        // console.log(v.properties.NAME, coords);
        if(coords[0][0][0]) {
            multi_polygon = true
            coords = coords.map((itm) => {
                // console.log(itm)
                return itm.map(b => [b[1], b[0]])
                // itm.map(b => console.log(b))
            })
        } else {
            coords = coords.map(a => [a[1], a[0]])
        }
        return [v.properties.NAME, multi_polygon].concat([coords]) 
    })
}

// maximum_x_value_in_whole_us_map = map_json.features.map((v) => {
//     let cods = v.geometry.coordinates.flat()
//     if (cods[0][0][0]) {
//         cods = cods.flat()
//     }
//     return cods
// }).flat()
// let maxx = 0; // maxx is the biggest longitude in the whole us map
// for(let i = 0; i < maximum_x_value_in_whole_us_map.length; i++) {
//     if(maximum_x_value_in_whole_us_map[i][0] > maxx) {
//         maxx = [maximum_x_value_in_whole_us_map[i][0], maximum_x_value_in_whole_us_map[i]]
//     }
// }
// console.log(maxx)
console.log(map_json);
console.log(processed_json)

var map = L.map('map').setView([38, -96], 5);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 10,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    // noWrap: true
}).addTo(map);
map.on('click', onMapClick);

processed_json.map((v) => {
    // console.log(v)
    switch(v[1]) {
        case true:
            // console.log("MULTIPOLYGON", v)
            let stt = v[2].map(cds => L.polygon(cds, state_display_original).addTo(map))
            // stt.multipolygon = true;
            // stt.state_name = v[0]
            states_on_map.push([stt, {multipolygon: true, state_name: v[0]}])
            break;
        case false:
            // console.log("POLYGON", v)
            let stt2 = L.polygon(v[2], state_display_original).addTo(map)
            // stt2.multipolygon = false
            // stt2.state_name = v[0]
            states_on_map.push([stt2, {multipolygon: false, state_name: v[0]}])
            break;
        default:
            throw new Error("UNKNOWN POLYGON TYPE!", v)
    }
})
console.log(states_on_map)