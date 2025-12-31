//import {fs,vs} from './models/pinguin'
//project 
import { fs, vs } from "./models/pinguin.js";
import { fs2, vs2 } from "./models/cube.js"



const BACKGROUND = "#101010";
const size = {
    x: 10,
    y: 10
}
const FOREGROUND = "#50FF50";
const ODDFOREGROUND = "#0000FF";

game.width = 700;
game.height = 700;
// game.draggable = true;
game2.width = 700;
game2.height = 700;
const ctx2 = game2.getContext("2d");

const ctx = game.getContext("2d");

function clear() {
    ctx.fillStyle = BACKGROUND;
    ctx.fillRect(0, 0, game.width, game.height)
    ctx2.fillStyle = BACKGROUND;
    ctx2.fillRect(0, 0, game2.width, game2.height)
}
function point({ x, y }, i) {
    //console.log(x,y)
    ctx.fillStyle = i % 2 === 0 ? FOREGROUND : ODDFOREGROUND;
    ctx.fillRect((x - size.x / 2), (y - size.y / 2), size.x, size.y);

}
function pointC({ x, y }, i) {
    ctx2.fillStyle = i % 2 === 0 ? FOREGROUND : ODDFOREGROUND;
    ctx2.fillRect((x - size.x / 2), (y - size.y / 2), size.x, size.y);
}

function rotate_xz({ x, y, z }, teta) {

    const c = Math.cos(teta);
    const s = Math.sin(teta);
    return {
        x: x * c - z * s,
        y: y,
        z: x * s + z * c
    }
}
function project({ x, y, z }) {
    return {
        x: x / z,
        y: y / z,
    }
}


function translate({ x, y, z }, dz) {
    return { x, y, z: z + dz }
}
const FPS = 60;
let dz = 1;
let angle = 0;
function frame() {
    const dt = 1 / FPS;
    //dz += 1*dt;
    angle += 1.50 * dt;
    clear();
    //Pinguino
    // for (let i = 0; i < vs.length; i++) {
    //     point(screen(project(translate(rotate_xz(vs[i], angle), dz))), i);
    // }
    //Cubo
    for (let i = 0; i < vs2.length; i++) {
        pointC(screen2(project(translate(rotate_xz(vs2[i], angle), dz))), i);
    }
    //Pinguino
    for (const f of fs) {
        for (let i = 0; i < f.length; i++) {
            const a = vs[f[i]]
            const b = vs[f[(i + 1) % f.length]]
            line(screen(project(translate(rotate_xz(a, angle), dz))),
                screen(project(translate(rotate_xz(b, angle), dz))));
        }
    }
    for (let i = 0; i < fs.length; i++) {
        const f = fs[i]
        const f2 = fs[(i + 1) % fs.length];
        for (let j = 0; j < f.length; j++) {
            const a = vs[f[j]]
            const b = vs[f2[j]]
            line(screen(project(translate(rotate_xz(a, angle), dz))),
                screen(project(translate(rotate_xz(b, angle), dz))));
        }
    }
    //Cubo
    for (const f of fs2) {
        for (let i = 0; i < f.length; i++) {
            const a = vs2[f[i]]
            const b = vs2[f[(i + 1) % f.length]]
            lineCube(screen2(project(translate(rotate_xz(a, angle), dz))),
                screen2(project(translate(rotate_xz(b, angle), dz))));
        }
    }
    // for (let i = 0; i < fs2.length; i++) {
    //     const f = fs2[i]
    //     const f2 = fs2[(i + 1) % fs2.length];
    //     for (let j = 0; j < f.length; j++) {
    //         const a = vs2[f[j]]
    //         const b = vs2[f2[j]]
    //         lineCube(screen2(project(translate(rotate_xz(a, angle), dz))),
    //             screen2(project(translate(rotate_xz(b, angle), dz))));
    //     }
    // }
    requestAnimationFrame(frame);
}
function line(p1, p2) {
    ctx.lineWidth = 1;
    ctx.strokeStyle = FOREGROUND;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
}
function lineCube(p1, p2) {
    ctx2.lineWidth = 1;
    ctx2.strokeStyle = FOREGROUND;
    ctx2.beginPath();
    ctx2.moveTo(p1.x, p1.y);
    ctx2.lineTo(p2.x, p2.y);
    ctx2.stroke();
}
function screen(p) {
    return {
        x: (p.x + 1) / 2 * game.width,
        y: (1 - (p.y + 1) / 2) * (game.height)
    };
}
function screen2(p) {
    return {
        x: (p.x + 1) / 2 * game2.width,
        y: (1 - (p.y + 1) / 2) * (game2.height)
    };
}
frame()
//setTimeout(frame(), 1000/FPS)