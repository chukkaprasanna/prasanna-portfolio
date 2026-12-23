/* ==========================================================================
   Prasanna Chukka — Pure Vanilla JavaScript
   Zero frameworks, zero imports, zero build step. Works directly via file://
   and on GitHub Pages without Node.js or npm.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Exact Inline SVG Icon Library (zero external icon CDN needed)
     ------------------------------------------------------------------------ */
  const ICONS = {"fileText":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-file-text\" aria-hidden=\"true\"><path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"></path><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"></path><path d=\"M10 9H8\"></path><path d=\"M16 13H8\"></path><path d=\"M16 17H8\"></path></svg>","menu":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-menu\" aria-hidden=\"true\"><path d=\"M4 5h16\"></path><path d=\"M4 12h16\"></path><path d=\"M4 19h16\"></path></svg>","moon":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-moon\" aria-hidden=\"true\"><path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"></path></svg>","sun":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-sun\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2v2\"></path><path d=\"M12 20v2\"></path><path d=\"m4.93 4.93 1.41 1.41\"></path><path d=\"m17.66 17.66 1.41 1.41\"></path><path d=\"M2 12h2\"></path><path d=\"M20 12h2\"></path><path d=\"m6.34 17.66-1.41 1.41\"></path><path d=\"m19.07 4.93-1.41 1.41\"></path></svg>","x":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-x\" aria-hidden=\"true\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg>","arrowDownRight":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-arrow-down-right\" aria-hidden=\"true\"><path d=\"m7 7 10 10\"></path><path d=\"M17 7v10H7\"></path></svg>","download":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-download\" aria-hidden=\"true\"><path d=\"M12 15V3\"></path><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path><path d=\"m7 10 5 5 5-5\"></path></svg>","externalLink":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-external-link\" aria-hidden=\"true\"><path d=\"M15 3h6v6\"></path><path d=\"M10 14 21 3\"></path><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"></path></svg>","mail":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-mail\" aria-hidden=\"true\"><path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"></path><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"></rect></svg>","sparkles":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-sparkles lucide-stars\" aria-hidden=\"true\"><path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"></path><path d=\"M20 2v4\"></path><path d=\"M22 4h-4\"></path><circle cx=\"4\" cy=\"20\" r=\"2\"></circle></svg>","layers":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-layers lucide-layers-3\" aria-hidden=\"true\"><path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"></path><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"></path><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"></path></svg>","graduationCap":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-graduation-cap\" aria-hidden=\"true\"><path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"></path><path d=\"M22 10v6\"></path><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"></path></svg>","target":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-target\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><circle cx=\"12\" cy=\"12\" r=\"6\"></circle><circle cx=\"12\" cy=\"12\" r=\"2\"></circle></svg>","bookOpenCheck":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-book-open-check\" aria-hidden=\"true\"><path d=\"M12 5v16\"></path><path d=\"m16 12 2 2 4-4\"></path><path d=\"M22 6V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2h4.001A2 2 0 0 0 22 17v-1.344\"></path></svg>","mapPin":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin\" aria-hidden=\"true\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>","cpu":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-cpu\" aria-hidden=\"true\"><path d=\"M12 20v2\"></path><path d=\"M12 2v2\"></path><path d=\"M17 20v2\"></path><path d=\"M17 2v2\"></path><path d=\"M2 12h2\"></path><path d=\"M2 17h2\"></path><path d=\"M2 7h2\"></path><path d=\"M20 12h2\"></path><path d=\"M20 17h2\"></path><path d=\"M20 7h2\"></path><path d=\"M7 20v2\"></path><path d=\"M7 2v2\"></path><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"></rect><rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"1\"></rect></svg>","database":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-database\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"></ellipse><path d=\"M3 5v14a9 3 0 0 0 18 0V5\"></path><path d=\"M3 12a9 3 0 0 0 18 0\"></path></svg>","hardDrive":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-hard-drive\" aria-hidden=\"true\"><path d=\"M10 16h.01\"></path><path d=\"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"></path><path d=\"M21.946 12.013H2.054\"></path><path d=\"M6 16h.01\"></path></svg>","server":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-server\" aria-hidden=\"true\"><rect width=\"20\" height=\"8\" x=\"2\" y=\"2\" rx=\"2\" ry=\"2\"></rect><rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" ry=\"2\"></rect><line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"></line><line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"></line></svg>","cloudUpload":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-cloud-upload lucide-upload-cloud\" aria-hidden=\"true\"><path d=\"M12 13v8\"></path><path d=\"M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742\"></path><path d=\"m9 16 3-3 3 3\"></path></svg>","briefcase":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-briefcase\" aria-hidden=\"true\"><path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"></path><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"></rect></svg>","calendar":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-calendar\" aria-hidden=\"true\"><path d=\"M8 2v3\"></path><path d=\"M16 2v3\"></path><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"></rect><path d=\"M3 9h18\"></path></svg>","activity":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-activity\" aria-hidden=\"true\"><path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"></path></svg>","bot":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-bot\" aria-hidden=\"true\"><path d=\"M12 8V4H8\"></path><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"></rect><path d=\"M2 14h2\"></path><path d=\"M20 14h2\"></path><path d=\"M15 13v2\"></path><path d=\"M9 13v2\"></path></svg>","cloud":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-cloud\" aria-hidden=\"true\"><path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\"></path></svg>","mic":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-mic\" aria-hidden=\"true\"><path d=\"M12 19v3\"></path><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"></path><rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\"></rect></svg>","refrigerator":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-refrigerator\" aria-hidden=\"true\"><path d=\"M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z\"></path><path d=\"M5 10h14\"></path><path d=\"M15 7v6\"></path></svg>","trendingDown":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-trending-down\" aria-hidden=\"true\"><path d=\"M16 17h6v-6\"></path><path d=\"m22 17-8.5-8.5-5 5L2 7\"></path></svg>","checkCircle2":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-check lucide-check-circle-2\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m16 9-5.5 5.5L8 12\"></path></svg>","arrowUpRight":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-arrow-up-right\" aria-hidden=\"true\"><path d=\"M7 7h10v10\"></path><path d=\"M7 17 17 7\"></path></svg>","award":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-award\" aria-hidden=\"true\"><path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\"></path><circle cx=\"12\" cy=\"8\" r=\"6\"></circle></svg>","rocket":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-rocket\" aria-hidden=\"true\"><path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"></path><path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\"></path><path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\"></path><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\"></path></svg>","shieldCheck":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-shield-check\" aria-hidden=\"true\"><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path><path d=\"m9 12 2 2 4-4\"></path></svg>","trophy":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-trophy\" aria-hidden=\"true\"><path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\"></path><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\"></path><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\"></path><path d=\"M4 22h16\"></path><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\"></path><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\"></path></svg>","code2":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-code-xml lucide-code-2\" aria-hidden=\"true\"><path d=\"m18 16 4-4-4-4\"></path><path d=\"m6 8-4 4 4 4\"></path><path d=\"m14.5 4-5 16\"></path></svg>","folderGit2":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-folder-git-2\" aria-hidden=\"true\"><path d=\"M18 19a5 5 0 0 1-5-5v8\"></path><path d=\"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5\"></path><circle cx=\"13\" cy=\"12\" r=\"2\"></circle><circle cx=\"20\" cy=\"19\" r=\"2\"></circle></svg>","gitFork":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-git-fork\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"18\" r=\"3\"></circle><circle cx=\"6\" cy=\"6\" r=\"3\"></circle><circle cx=\"18\" cy=\"6\" r=\"3\"></circle><path d=\"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9\"></path><path d=\"M12 12v3\"></path></svg>","users":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-users\" aria-hidden=\"true\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"></path><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle></svg>","check":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-check\" aria-hidden=\"true\"><path d=\"M20 6 9 17l-5-5\"></path></svg>","copy":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-copy\" aria-hidden=\"true\"><rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"></rect><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"></path></svg>","send":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-send\" aria-hidden=\"true\"><path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\"></path><path d=\"M20.7 3.3 9.34 14.66\"></path></svg>","arrowUp":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-arrow-up\" aria-hidden=\"true\"><path d=\"m5 12 7-7 7 7\"></path><path d=\"M12 19V5\"></path></svg>","github":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 496 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z\"></path></svg>","linkedin":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 448 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z\"></path></svg>","leetcode":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z\"></path></svg>","python":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 448 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M439.8 200.5c-7.7-30.9-22.3-54.2-53.4-54.2h-40.1v47.4c0 36.8-31.2 67.8-66.8 67.8H172.7c-29.2 0-53.4 25-53.4 54.3v101.8c0 29 25.2 46 53.4 54.3 33.8 9.9 66.3 11.7 106.8 0 26.9-7.8 53.4-23.5 53.4-54.3v-40.7H226.2v-13.6h160.2c31.1 0 42.6-21.7 53.4-54.2 11.2-33.5 10.7-65.7 0-108.6zM286.2 404c11.1 0 20.1 9.1 20.1 20.3 0 11.3-9 20.4-20.1 20.4-11 0-20.1-9.2-20.1-20.4.1-11.3 9.1-20.3 20.1-20.3zM167.8 248.1h106.8c29.7 0 53.4-24.5 53.4-54.3V91.9c0-29-24.4-50.7-53.4-55.6-35.8-5.9-74.7-5.6-106.8.1-45.2 8-53.4 24.7-53.4 55.6v40.7h106.9v13.6h-147c-31.1 0-58.3 18.7-66.8 54.2-9.8 40.7-10.2 66.1 0 108.6 7.6 31.6 25.7 54.2 56.8 54.2H101v-48.8c0-35.3 30.5-66.4 66.8-66.4zm-6.7-142.6c-11.1 0-20.1-9.1-20.1-20.3.1-11.3 9-20.4 20.1-20.4 11 0 20.1 9.2 20.1 20.4s-9 20.3-20.1 20.3z\"></path></svg>","javascript":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 448 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 32v448h448V32H0zm243.8 349.4c0 43.6-25.6 63.5-62.9 63.5-33.7 0-53.2-17.4-63.2-38.5l34.3-20.7c6.6 11.7 12.6 21.6 27.1 21.6 13.8 0 22.6-5.4 22.6-26.5V237.7h42.1v143.7zm99.6 63.5c-39.1 0-64.4-18.6-76.7-43l34.3-19.8c9 14.7 20.8 25.6 41.5 25.6 17.4 0 28.6-8.7 28.6-20.8 0-14.4-11.4-19.5-30.7-28l-10.5-4.5c-30.4-12.9-50.5-29.2-50.5-63.5 0-31.6 24.1-55.6 61.6-55.6 26.8 0 46 9.3 59.8 33.7L368 290c-7.2-12.9-15-18-27.1-18-12.3 0-20.1 7.8-20.1 18 0 12.6 7.8 17.7 25.9 25.6l10.5 4.5c35.8 15.3 55.9 31 55.9 66.2 0 37.8-29.8 58.6-69.7 58.6z\"></path></svg>","java":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 384 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M277.74 312.9c9.8-6.7 23.4-12.5 23.4-12.5s-38.7 7-77.2 10.2c-47.1 3.9-97.7 4.7-123.1 1.3-60.1-8 33-30.1 33-30.1s-36.1-2.4-80.6 19c-52.5 25.4 130 37 224.5 12.1zm-85.4-32.1c-19-42.7-83.1-80.2 0-145.8C296 53.2 242.84 0 242.84 0c21.5 84.5-75.6 110.1-110.7 162.6-23.9 35.9 11.7 74.4 60.2 118.2zm114.6-176.2c.1 0-175.2 43.8-91.5 140.2 24.7 28.4-6.5 54-6.5 54s62.7-32.4 33.9-72.9c-26.9-37.8-47.5-56.6 64.1-121.3zm-6.1 270.5a12.19 12.19 0 0 1-2 2.6c128.3-33.7 81.1-118.9 19.8-97.3a17.33 17.33 0 0 0-8.2 6.3 70.45 70.45 0 0 1 11-3c31-6.5 75.5 41.5-20.6 91.4zM348 437.4s14.5 11.9-15.9 21.2c-57.9 17.5-240.8 22.8-291.6.7-18.3-7.9 16-19 26.8-21.3 11.2-2.4 17.7-2 17.7-2-20.3-14.3-131.3 28.1-56.4 40.2C232.84 509.4 401 461.3 348 437.4zM124.44 396c-78.7 22 47.9 67.4 148.1 24.5a185.89 185.89 0 0 1-28.2-13.8c-44.7 8.5-65.4 9.1-106 4.5-33.5-3.8-13.9-15.2-13.9-15.2zm179.8 97.2c-78.7 14.8-175.8 13.1-233.3 3.6 0-.1 11.8 9.7 72.4 13.6 92.2 5.9 233.8-3.3 237.1-46.9 0 0-6.4 16.5-76.2 29.7zM260.64 353c-59.2 11.4-93.5 11.1-136.8 6.6-33.5-3.5-11.6-19.7-11.6-19.7-86.8 28.8 48.2 61.4 169.5 25.9a60.37 60.37 0 0 1-21.1-12.8z\"></path></svg>","react":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 512 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M418.2 177.2c-5.4-1.8-10.8-3.5-16.2-5.1.9-3.7 1.7-7.4 2.5-11.1 12.3-59.6 4.2-107.5-23.1-123.3-26.3-15.1-69.2.6-112.6 38.4-4.3 3.7-8.5 7.6-12.5 11.5-2.7-2.6-5.5-5.2-8.3-7.7-45.5-40.4-91.1-57.4-118.4-41.5-26.2 15.2-34 60.3-23 116.7 1.1 5.6 2.3 11.1 3.7 16.7-6.4 1.8-12.7 3.8-18.6 5.9C38.3 196.2 0 225.4 0 255.6c0 31.2 40.8 62.5 96.3 81.5 4.5 1.5 9 3 13.6 4.3-1.5 6-2.8 11.9-4 18-10.5 55.5-2.3 99.5 23.9 114.6 27 15.6 72.4-.4 116.6-39.1 3.5-3.1 7-6.3 10.5-9.7 4.4 4.3 9 8.4 13.6 12.4 42.8 36.8 85.1 51.7 111.2 36.6 27-15.6 35.8-62.9 24.4-120.5-.9-4.4-1.9-8.9-3-13.5 3.2-.9 6.3-1.9 9.4-2.9 57.7-19.1 99.5-50 99.5-81.7 0-30.3-39.4-59.7-93.8-78.4zM282.9 92.3c37.2-32.4 71.9-45.1 87.7-36 16.9 9.7 23.4 48.9 12.8 100.4-.7 3.4-1.4 6.7-2.3 10-22.2-5-44.7-8.6-67.3-10.6-13-18.6-27.2-36.4-42.6-53.1 3.9-3.7 7.7-7.2 11.7-10.7zM167.2 307.5c5.1 8.7 10.3 17.4 15.8 25.9-15.6-1.7-31.1-4.2-46.4-7.5 4.4-14.4 9.9-29.3 16.3-44.5 4.6 8.8 9.3 17.5 14.3 26.1zm-30.3-120.3c14.4-3.2 29.7-5.8 45.6-7.8-5.3 8.3-10.5 16.8-15.4 25.4-4.9 8.5-9.7 17.2-14.2 26-6.3-14.9-11.6-29.5-16-43.6zm27.4 68.9c6.6-13.8 13.8-27.3 21.4-40.6s15.8-26.2 24.4-38.9c15-1.1 30.3-1.7 45.9-1.7s31 .6 45.9 1.7c8.5 12.6 16.6 25.5 24.3 38.7s14.9 26.7 21.7 40.4c-6.7 13.8-13.9 27.4-21.6 40.8-7.6 13.3-15.7 26.2-24.2 39-14.9 1.1-30.4 1.6-46.1 1.6s-30.9-.5-45.6-1.4c-8.7-12.7-16.9-25.7-24.6-39s-14.8-26.8-21.5-40.6zm180.6 51.2c5.1-8.8 9.9-17.7 14.6-26.7 6.4 14.5 12 29.2 16.9 44.3-15.5 3.5-31.2 6.2-47 8 5.4-8.4 10.5-17 15.5-25.6zm14.4-76.5c-4.7-8.8-9.5-17.6-14.5-26.2-4.9-8.5-10-16.9-15.3-25.2 16.1 2 31.5 4.7 45.9 8-4.6 14.8-10 29.2-16.1 43.4zM256.2 118.3c10.5 11.4 20.4 23.4 29.6 35.8-19.8-.9-39.7-.9-59.5 0 9.8-12.9 19.9-24.9 29.9-35.8zM140.2 57c16.8-9.8 54.1 4.2 93.4 39 2.5 2.2 5 4.6 7.6 7-15.5 16.7-29.8 34.5-42.9 53.1-22.6 2-45 5.5-67.2 10.4-1.3-5.1-2.4-10.3-3.5-15.5-9.4-48.4-3.2-84.9 12.6-94zm-24.5 263.6c-4.2-1.2-8.3-2.5-12.4-3.9-21.3-6.7-45.5-17.3-63-31.2-10.1-7-16.9-17.8-18.8-29.9 0-18.3 31.6-41.7 77.2-57.6 5.7-2 11.5-3.8 17.3-5.5 6.8 21.7 15 43 24.5 63.6-9.6 20.9-17.9 42.5-24.8 64.5zm116.6 98c-16.5 15.1-35.6 27.1-56.4 35.3-11.1 5.3-23.9 5.8-35.3 1.3-15.9-9.2-22.5-44.5-13.5-92 1.1-5.6 2.3-11.2 3.7-16.7 22.4 4.8 45 8.1 67.9 9.8 13.2 18.7 27.7 36.6 43.2 53.4-3.2 3.1-6.4 6.1-9.6 8.9zm24.5-24.3c-10.2-11-20.4-23.2-30.3-36.3 9.6.4 19.5.6 29.5.6 10.3 0 20.4-.2 30.4-.7-9.2 12.7-19.1 24.8-29.6 36.4zm130.7 30c-.9 12.2-6.9 23.6-16.5 31.3-15.9 9.2-49.8-2.8-86.4-34.2-4.2-3.6-8.4-7.5-12.7-11.5 15.3-16.9 29.4-34.8 42.2-53.6 22.9-1.9 45.7-5.4 68.2-10.5 1 4.1 1.9 8.2 2.7 12.2 4.9 21.6 5.7 44.1 2.5 66.3zm18.2-107.5c-2.8.9-5.6 1.8-8.5 2.6-7-21.8-15.6-43.1-25.5-63.8 9.6-20.4 17.7-41.4 24.5-62.9 5.2 1.5 10.2 3.1 15 4.7 46.6 16 79.3 39.8 79.3 58 0 19.6-34.9 44.9-84.8 61.4zm-149.7-15c25.3 0 45.8-20.5 45.8-45.8s-20.5-45.8-45.8-45.8c-25.3 0-45.8 20.5-45.8 45.8s20.5 45.8 45.8 45.8z\"></path></svg>","html":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 384 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 32l34.9 395.8L191.5 480l157.6-52.2L384 32H0zm308.2 127.9H124.4l4.1 49.4h175.6l-13.6 148.4-97.9 27v.3h-1.1l-98.7-27.3-6-75.8h47.7L138 320l53.5 14.5 53.7-14.5 6-62.2H84.3L71.5 112.2h241.1l-4.4 47.7z\"></path></svg>","css":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 384 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 32l34.9 395.8L192 480l157.1-52.2L384 32H0zm313.1 80l-4.8 47.3L193 208.6l-.3.1h111.5l-12.8 146.6-98.2 28.7-98.8-29.2-6.4-73.9h48.9l3.2 38.3 52.6 13.3 54.7-15.4 3.7-61.6-166.3-.5v-.1l-.2.1-3.6-46.3L193.1 162l6.5-2.7H76.7L70.9 112h242.2z\"></path></svg>","bootstrap":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 576 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M333.5,201.4c0-22.1-15.6-34.3-43-34.3h-50.4v71.2h42.5C315.4,238.2,333.5,225,333.5,201.4z M517,188.6 c-9.5-30.9-10.9-68.8-9.8-98.1c1.1-30.5-22.7-58.5-54.7-58.5H123.7c-32.1,0-55.8,28.1-54.7,58.5c1,29.3-0.3,67.2-9.8,98.1 c-9.6,31-25.7,50.6-52.2,53.1v28.5c26.4,2.5,42.6,22.1,52.2,53.1c9.5,30.9,10.9,68.8,9.8,98.1c-1.1,30.5,22.7,58.5,54.7,58.5h328.7 c32.1,0,55.8-28.1,54.7-58.5c-1-29.3,0.3-67.2,9.8-98.1c9.6-31,25.7-50.6,52.1-53.1v-28.5C542.7,239.2,526.5,219.6,517,188.6z M300.2,375.1h-97.9V136.8h97.4c43.3,0,71.7,23.4,71.7,59.4c0,25.3-19.1,47.9-43.5,51.8v1.3c33.2,3.6,55.5,26.6,55.5,58.3 C383.4,349.7,352.1,375.1,300.2,375.1z M290.2,266.4h-50.1v78.4h52.3c34.2,0,52.3-13.7,52.3-39.5 C344.7,279.6,326.1,266.4,290.2,266.4z\"></path></svg>","node":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 448 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M224 508c-6.7 0-13.5-1.8-19.4-5.2l-61.7-36.5c-9.2-5.2-4.7-7-1.7-8 12.3-4.3 14.8-5.2 27.9-12.7 1.4-.8 3.2-.5 4.6.4l47.4 28.1c1.7 1 4.1 1 5.7 0l184.7-106.6c1.7-1 2.8-3 2.8-5V149.3c0-2.1-1.1-4-2.9-5.1L226.8 37.7c-1.7-1-4-1-5.7 0L36.6 144.3c-1.8 1-2.9 3-2.9 5.1v213.1c0 2 1.1 4 2.9 4.9l50.6 29.2c27.5 13.7 44.3-2.4 44.3-18.7V167.5c0-3 2.4-5.3 5.4-5.3h23.4c2.9 0 5.4 2.3 5.4 5.3V378c0 36.6-20 57.6-54.7 57.6-10.7 0-19.1 0-42.5-11.6l-48.4-27.9C8.1 389.2.7 376.3.7 362.4V149.3c0-13.8 7.4-26.8 19.4-33.7L204.6 9c11.7-6.6 27.2-6.6 38.8 0l184.7 106.7c12 6.9 19.4 19.8 19.4 33.7v213.1c0 13.8-7.4 26.7-19.4 33.7L243.4 502.8c-5.9 3.4-12.6 5.2-19.4 5.2zm149.1-210.1c0-39.9-27-50.5-83.7-58-57.4-7.6-63.2-11.5-63.2-24.9 0-11.1 4.9-25.9 47.4-25.9 37.9 0 51.9 8.2 57.7 33.8.5 2.4 2.7 4.2 5.2 4.2h24c1.5 0 2.9-.6 3.9-1.7s1.5-2.6 1.4-4.1c-3.7-44.1-33-64.6-92.2-64.6-52.7 0-84.1 22.2-84.1 59.5 0 40.4 31.3 51.6 81.8 56.6 60.5 5.9 65.2 14.8 65.2 26.7 0 20.6-16.6 29.4-55.5 29.4-48.9 0-59.6-12.3-63.2-36.6-.4-2.6-2.6-4.5-5.3-4.5h-23.9c-3 0-5.3 2.4-5.3 5.3 0 31.1 16.9 68.2 97.8 68.2 58.4-.1 92-23.2 92-63.4z\"></path></svg>","express":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z\"></path></svg>","flask":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.011-.018-.82-1.506c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004.106.062.127.128.13.327Zm.68 7c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.35 19.35 0 0 1-1.81-2.83l8.24-3.689Zm12.432 8.786h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178 2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.302.302 0 0 1 .342.086l.748-.288a.306.306 0 0 1 .341.086l.583.89Z\"></path></svg>","jwt":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M10.2 0v6.456L12 8.928l1.8-2.472V0zm3.6 6.456v3.072l2.904-.96L20.52 3.36l-2.928-2.136zm2.904 2.112l-1.8 2.496 2.928.936 6.144-1.992-1.128-3.432zM17.832 12l-2.928.936 1.8 2.496 6.144 1.992 1.128-3.432zm-1.128 3.432l-2.904-.96v3.072l3.792 5.232 2.928-2.136zM13.8 17.544L12 15.072l-1.8 2.472V24h3.6zm-3.6 0v-3.072l-2.904.96L3.48 20.64l2.928 2.136zm-2.904-2.112l1.8-2.496L6.168 12 .024 13.992l1.128 3.432zM6.168 12l2.928-.936-1.8-2.496-6.144-1.992-1.128 3.432zm1.128-3.432l2.904.96V6.456L6.408 1.224 3.48 3.36Z\"></path></svg>","langchain":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M13.796 0a6.93 6.93 0 0 0-4.91 2.019L5.451 5.455l3.273 3.27 3.432-3.432a2.284 2.284 0 0 1 3.277 0 2.28 2.28 0 0 1 0 3.275L12 12.001l3.273 3.273 3.433-3.435c2.692-2.692 2.692-7.127 0-9.82A6.92 6.92 0 0 0 13.796 0m-5.07 8.728-3.433 3.434c-2.692 2.693-2.692 7.126 0 9.819A6.92 6.92 0 0 0 10.203 24a6.93 6.93 0 0 0 4.911-2.02l3.432-3.432-3.271-3.272-3.433 3.433a2.284 2.284 0 0 1-3.277 0 2.28 2.28 0 0 1 0-3.276L12 12z\"></path></svg>","gemini":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81\"></path></svg>","sklearn":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15.601 5.53c-1.91.035-3.981.91-5.63 2.56-2.93 2.93-2.083 8.53-1.088 9.525.805.804 6.595 1.843 9.526-1.088a9.74 9.74 0 0 0 .584-.643c.043-.292.205-.66.489-1.106a1.848 1.848 0 0 1-.537.176c-.144.265-.37.55-.676.855-.354.335-.607.554-.76.656a.795.795 0 0 1-.437.152c-.35 0-.514-.308-.494-.924-.22.316-.425.549-.612.7a.914.914 0 0 1-.578.224c-.194 0-.36-.09-.496-.273a1.03 1.03 0 0 1-.193-.507 4.016 4.016 0 0 1-.726.583c-.224.132-.47.197-.74.197-.3 0-.543-.096-.727-.288a.978.978 0 0 1-.257-.524v.004c-.3.276-.564.48-.79.611a1.295 1.295 0 0 1-.649.197.693.693 0 0 1-.571-.275c-.145-.183-.218-.43-.218-.739 0-.464.101-1.02.302-1.67.201-.65.445-1.25.733-1.797l.842-.312a.21.21 0 0 1 .06-.013c.063 0 .116.047.157.14.04.095.061.221.061.38 0 .451-.104.888-.312 1.31-.207.422-.532.873-.974 1.352-.018.23-.027.388-.027.474 0 .193.036.345.106.458.071.113.165.169.282.169a.71.71 0 0 0 .382-.13c.132-.084.333-.26.602-.523.028-.418.187-.798.482-1.142.324-.38.685-.569 1.08-.569.206 0 .37.054.494.16a.524.524 0 0 1 .186.417c0 .458-.486.829-1.459 1.114.088.43.32.646.693.646a.807.807 0 0 0 .417-.117c.129-.076.321-.243.575-.497.032-.252.118-.495.259-.728.182-.3.416-.544.701-.73.285-.185.537-.278.756-.278.276 0 .47.127.58.381l.677-.374h.186l-.292.971c-.15.488-.226.823-.226 1.004 0 .19.067.285.202.285.086 0 .181-.045.285-.137.104-.092.25-.232.437-.42v.001c.143-.155.274-.32.392-.494-.19-.084-.285-.21-.285-.375 0-.17.058-.352.174-.545.116-.194.275-.29.479-.29.172 0 .258.088.258.265 0 .139-.05.338-.149.596.367-.04.687-.32.961-.842l.228-.01c1.059-2.438.828-5.075-.83-6.732-1.019-1.02-2.408-1.5-3.895-1.471zm4.725 8.203a8.938 8.938 0 0 1-1.333 2.151 1.09 1.09 0 0 0-.012.147c0 .168.047.309.14.423.092.113.206.17.34.17.296 0 .714-.264 1.254-.787-.001.04-.003.08-.003.121 0 .146.012.368.036.666l.733-.172c0-.2.003-.357.01-.474.01-.157.033-.33.066-.517.02-.11.07-.216.152-.315l.186-.216a5.276 5.276 0 0 1 .378-.397c.062-.055.116-.099.162-.13a.26.26 0 0 1 .123-.046c.055 0 .083.035.083.106 0 .07-.052.236-.156.497-.194.486-.292.848-.292 1.084 0 .175.046.314.136.418a.45.45 0 0 0 .358.155c.365 0 .803-.269 1.313-.808v-.381c-.361.426-.623.64-.784.64-.109 0-.163-.067-.163-.2 0-.1.065-.316.195-.65.19-.486.285-.836.285-1.048a.464.464 0 0 0-.112-.319.36.36 0 0 0-.282-.127c-.165 0-.354.077-.567.233-.213.156-.5.436-.863.84.053-.262.165-.622.335-1.08l-.809.156a6.54 6.54 0 0 0-.399 1.074c-.04.156-.07.316-.092.48a7.447 7.447 0 0 1-.49.45.38.38 0 0 1-.229.08.208.208 0 0 1-.174-.082.352.352 0 0 1-.064-.222c0-.1.019-.214.056-.343.038-.13.12-.373.249-.731l.308-.849zm-17.21-2.927c-.863-.016-1.67.263-2.261.854-1.352 1.352-1.07 3.827.631 5.527 1.7 1.701 4.95 1.21 5.527.632.467-.466 1.07-3.827-.631-5.527-.957-.957-2.158-1.465-3.267-1.486zm12.285.358h.166v.21H15.4zm.427 0h.166v.865l.46-.455h.195l-.364.362.428.684h-.198l-.357-.575-.164.166v.41h-.166zm1.016 0h.166v.21h-.166zm.481.122h.166v.288h.172v.135h-.172v.717c0 .037.006.062.02.075.012.013.037.02.074.02a.23.23 0 0 0 .078-.01v.141a.802.802 0 0 1-.136.014.23.23 0 0 1-.15-.043.15.15 0 0 1-.052-.123v-.79h-.141v-.136h.141zm-3.562.258c.081 0 .15.012.207.038.057.024.1.061.13.11s.045.106.045.173h-.176c-.006-.111-.075-.167-.208-.167a.285.285 0 0 0-.164.041.134.134 0 0 0-.06.117c0 .035.015.065.045.088.03.024.08.044.15.06l.16.039a.47.47 0 0 1 .224.105c.047.046.07.108.07.186a.3.3 0 0 1-.052.175.327.327 0 0 1-.152.116.585.585 0 0 1-.226.041c-.136 0-.24-.03-.309-.088-.069-.059-.105-.149-.109-.269h.176c.004.037.01.065.017.084a.166.166 0 0 0 .034.054c.044.043.112.065.204.065a.31.31 0 0 0 .177-.045.139.139 0 0 0 .067-.119.116.116 0 0 0-.038-.09.287.287 0 0 0-.124-.055l-.156-.038a1.248 1.248 0 0 1-.159-.05.359.359 0 0 1-.098-.061.22.22 0 0 1-.058-.083.32.32 0 0 1-.016-.108c0-.096.036-.174.109-.232a.45.45 0 0 1 .29-.087zm1.035 0a.46.46 0 0 1 .202.043.351.351 0 0 1 .187.212.577.577 0 0 1 .023.126h-.168a.256.256 0 0 0-.078-.168.242.242 0 0 0-.17-.06.248.248 0 0 0-.155.05.306.306 0 0 0-.1.144.662.662 0 0 0-.034.224.58.58 0 0 0 .035.214.299.299 0 0 0 .101.135.261.261 0 0 0 .157.048c.142 0 .227-.084.256-.252h.167a.519.519 0 0 1-.065.22.35.35 0 0 1-.146.138.464.464 0 0 1-.216.048.448.448 0 0 1-.246-.066.441.441 0 0 1-.161-.192.703.703 0 0 1-.057-.293c0-.085.01-.163.032-.233a.522.522 0 0 1 .095-.182.403.403 0 0 1 .15-.117.453.453 0 0 1 .191-.04zm.603.03h.166v1.046H15.4zm1.443 0h.166v1.046h-.166zm-5.05.618c-.08 0-.2.204-.356.611-.155.407-.308.977-.459 1.71.281-.312.509-.662.683-1.05.175-.387.262-.72.262-.999a.455.455 0 0 0-.036-.197c-.025-.05-.056-.075-.093-.075zm4.662 1.797c-.221 0-.431.188-.629.563-.197.376-.296.722-.296 1.038 0 .12.029.216.088.29a.273.273 0 0 0 .223.111c.221 0 .43-.188.625-.565.196-.377.294-.725.294-1.043a.457.457 0 0 0-.083-.29.269.269 0 0 0-.222-.104zm-2.848.007c-.146 0-.285.11-.417.333-.133.222-.2.51-.2.866.566-.159.849-.452.849-.881 0-.212-.077-.318-.232-.318Z\"></path></svg>","pandas":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M16.922 0h2.623v18.104h-2.623zm-4.126 12.94h2.623v2.57h-2.623zm0-7.037h2.623v5.446h-2.623zm0 11.197h2.623v5.446h-2.623zM4.456 5.896h2.622V24H4.455zm4.213 2.559h2.623v2.57H8.67zm0 4.151h2.623v5.447H8.67zm0-11.187h2.623v5.446H8.67Z\"></path></svg>","opencv":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M11.8992.8525C8.735.8525 6.17 3.4175 6.17 6.5817c0 2.102 1.1321 3.9398 2.8198 4.9366l1.6412-2.7849c.0411-.0699.0176-.1593-.0495-.2048-.6233-.4227-1.0328-1.137-1.0328-1.947 0-1.298 1.0524-2.3504 2.3505-2.3504 1.2981 0 2.3505 1.0524 2.3505 2.3505 0 .8098-.4095 1.5242-1.0328 1.947-.0671.0454-.0907.1348-.0495.2047l1.6414 2.785c1.6878-.9969 2.8199-2.8346 2.8199-4.9367 0-3.1642-2.5653-5.7292-5.7295-5.7292zm-6.17 10.8366C2.565 11.6891 0 14.2541 0 17.4183c0 3.1642 2.565 5.7292 5.7292 5.7292 3.1798 0 5.8074-2.6995 5.7275-5.8762H8.2313c-.0847 0-.1513.0717-.1519.1564-.0082 1.266-1.0644 2.3411-2.3502 2.3411-1.2981 0-2.3505-1.0524-2.3505-2.3505 0-1.2982 1.0524-2.3505 2.3505-2.3505.34 0 .663.0724.9547.2022.0713.0318.1566.0077.1962-.0595l1.6464-2.7935c-.8273-.4636-1.7815-.7279-2.7973-.7279zm15.4424.7614l-1.6366 2.7878c-.041.07-.0172.1594.05.2048.624.4217 1.0348 1.1354 1.0363 1.9452.0022 1.298-1.0483 2.352-2.3465 2.3542-1.298.0023-2.3523-1.0482-2.3545-2.3462-.0015-.8098.4068-1.5248 1.0294-1.9486.067-.0457.0905-.1353.0492-.2051l-1.6464-2.7818c-1.6859.9998-2.8146 2.8394-2.811 4.9415.0056 3.1641 2.575 5.7248 5.7393 5.7192 3.1641-.0054 5.7246-2.575 5.7192-5.7392-.0037-2.1022-1.139-3.938-2.8284-4.9318z\"></path></svg>","sql":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 448 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M448 73.143v45.714C448 159.143 347.667 192 224 192S0 159.143 0 118.857V73.143C0 32.857 100.333 0 224 0s224 32.857 224 73.143zM448 176v102.857C448 319.143 347.667 352 224 352S0 319.143 0 278.857V176c48.125 33.143 136.208 48.572 224 48.572S399.874 209.143 448 176zm0 160v102.857C448 479.143 347.667 512 224 512S0 479.143 0 438.857V336c48.125 33.143 136.208 48.572 224 48.572S399.874 369.143 448 336z\"></path></svg>","mongodb":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z\"></path></svg>","postgresql":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z\"></path></svg>","aws":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 640 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M180.41 203.01c-.72 22.65 10.6 32.68 10.88 39.05a8.164 8.164 0 0 1-4.1 6.27l-12.8 8.96a10.66 10.66 0 0 1-5.63 1.92c-.43-.02-8.19 1.83-20.48-25.61a78.608 78.608 0 0 1-62.61 29.45c-16.28.89-60.4-9.24-58.13-56.21-1.59-38.28 34.06-62.06 70.93-60.05 7.1.02 21.6.37 46.99 6.27v-15.62c2.69-26.46-14.7-46.99-44.81-43.91-2.4.01-19.4-.5-45.84 10.11-7.36 3.38-8.3 2.82-10.75 2.82-7.41 0-4.36-21.48-2.94-24.2 5.21-6.4 35.86-18.35 65.94-18.18a76.857 76.857 0 0 1 55.69 17.28 70.285 70.285 0 0 1 17.67 52.36l-.01 69.29zM93.99 235.4c32.43-.47 46.16-19.97 49.29-30.47 2.46-10.05 2.05-16.41 2.05-27.4-9.67-2.32-23.59-4.85-39.56-4.87-15.15-1.14-42.82 5.63-41.74 32.26-1.24 16.79 11.12 31.4 29.96 30.48zm170.92 23.05c-7.86.72-11.52-4.86-12.68-10.37l-49.8-164.65c-.97-2.78-1.61-5.65-1.92-8.58a4.61 4.61 0 0 1 3.86-5.25c.24-.04-2.13 0 22.25 0 8.78-.88 11.64 6.03 12.55 10.37l35.72 140.83 33.16-140.83c.53-3.22 2.94-11.07 12.8-10.24h17.16c2.17-.18 11.11-.5 12.68 10.37l33.42 142.63L420.98 80.1c.48-2.18 2.72-11.37 12.68-10.37h19.72c.85-.13 6.15-.81 5.25 8.58-.43 1.85 3.41-10.66-52.75 169.9-1.15 5.51-4.82 11.09-12.68 10.37h-18.69c-10.94 1.15-12.51-9.66-12.68-10.75L328.67 110.7l-32.78 136.99c-.16 1.09-1.73 11.9-12.68 10.75h-18.3zm273.48 5.63c-5.88.01-33.92-.3-57.36-12.29a12.802 12.802 0 0 1-7.81-11.91v-10.75c0-8.45 6.2-6.9 8.83-5.89 10.04 4.06 16.48 7.14 28.81 9.6 36.65 7.53 52.77-2.3 56.72-4.48 13.15-7.81 14.19-25.68 5.25-34.95-10.48-8.79-15.48-9.12-53.13-21-4.64-1.29-43.7-13.61-43.79-52.36-.61-28.24 25.05-56.18 69.52-55.95 12.67-.01 46.43 4.13 55.57 15.62 1.35 2.09 2.02 4.55 1.92 7.04v10.11c0 4.44-1.62 6.66-4.87 6.66-7.71-.86-21.39-11.17-49.16-10.75-6.89-.36-39.89.91-38.41 24.97-.43 18.96 26.61 26.07 29.7 26.89 36.46 10.97 48.65 12.79 63.12 29.58 17.14 22.25 7.9 48.3 4.35 55.44-19.08 37.49-68.42 34.44-69.26 34.42zm40.2 104.86c-70.03 51.72-171.69 79.25-258.49 79.25A469.127 469.127 0 0 1 2.83 327.46c-6.53-5.89-.77-13.96 7.17-9.47a637.37 637.37 0 0 0 316.88 84.12 630.22 630.22 0 0 0 241.59-49.55c11.78-5 21.77 7.8 10.12 16.38zm29.19-33.29c-8.96-11.52-59.28-5.38-81.81-2.69-6.79.77-7.94-5.12-1.79-9.47 40.07-28.17 105.88-20.1 113.44-10.63 7.55 9.47-2.05 75.41-39.56 106.91-5.76 4.87-11.27 2.3-8.71-4.1 8.44-21.25 27.39-68.49 18.43-80.02z\"></path></svg>","git":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" viewBox=\"0 0 448 512\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M439.55 236.05L244 40.45a28.87 28.87 0 0 0-40.81 0l-40.66 40.63 51.52 51.52c27.06-9.14 52.68 16.77 43.39 43.68l49.66 49.66c34.23-11.8 61.18 31 35.47 56.69-26.49 26.49-70.21-2.87-56-37.34L240.22 199v121.85c25.3 12.54 22.26 41.85 9.08 55a34.34 34.34 0 0 1-48.55 0c-17.57-17.6-11.07-46.91 11.25-56v-123c-20.8-8.51-24.6-30.74-18.64-45L142.57 101 8.45 235.14a28.86 28.86 0 0 0 0 40.81l195.61 195.6a28.86 28.86 0 0 0 40.8 0l194.69-194.69a28.86 28.86 0 0 0 0-40.81z\"></path></svg>","vite":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746.6.6 0 0 1 .08-.157L5.008.78a.57.57 0 0 1 .467-.24h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745c.238 0 .424.138.513.322a.56.56 0 0 1-.063.603z\"></path></svg>","postman":"<svg stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" role=\"img\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" height=\"1em\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M13.527.099C6.955-.744.942 3.9.099 10.473c-.843 6.572 3.8 12.584 10.373 13.428 6.573.843 12.587-3.801 13.428-10.374C24.744 6.955 20.101.943 13.527.099zm2.471 7.485a.855.855 0 0 0-.593.25l-4.453 4.453-.307-.307-.643-.643c4.389-4.376 5.18-4.418 5.996-3.753zm-4.863 4.861l4.44-4.44a.62.62 0 1 1 .847.903l-4.699 4.125-.588-.588zm.33.694l-1.1.238a.06.06 0 0 1-.067-.032.06.06 0 0 1 .01-.073l.645-.645.512.512zm-2.803-.459l1.172-1.172.879.878-1.979.426a.074.074 0 0 1-.085-.039.072.072 0 0 1 .013-.093zm-3.646 6.058a.076.076 0 0 1-.069-.083.077.077 0 0 1 .022-.046h.002l.946-.946 1.222 1.222-2.123-.147zm2.425-1.256a.228.228 0 0 0-.117.256l.203.865a.125.125 0 0 1-.211.117h-.003l-.934-.934-.294-.295 3.762-3.758 1.82-.393.874.874c-1.255 1.102-2.971 2.201-5.1 3.268zm5.279-3.428h-.002l-.839-.839 4.699-4.125a.952.952 0 0 0 .119-.127c-.148 1.345-2.029 3.245-3.977 5.091zm3.657-6.46l-.003-.002a1.822 1.822 0 0 1 2.459-2.684l-1.61 1.613a.119.119 0 0 0 0 .169l1.247 1.247a1.817 1.817 0 0 1-2.093-.343zm2.578 0a1.714 1.714 0 0 1-.271.218h-.001l-1.207-1.207 1.533-1.533c.661.72.637 1.832-.054 2.522zM18.855 6.05a.143.143 0 0 0-.053.157.416.416 0 0 1-.053.45.14.14 0 0 0 .023.197.141.141 0 0 0 .084.03.14.14 0 0 0 .106-.05.691.691 0 0 0 .087-.751.138.138 0 0 0-.194-.033z\"></path></svg>"};

  function icon(name) {
    return ICONS[name] || '';
  }

  function hydrateIcons(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.getAttribute('data-icon');
      if (name && ICONS[name]) {
        el.innerHTML = ICONS[name];
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Portfolio Data (Single Source of Truth — Easy to Edit Anytime)
     ------------------------------------------------------------------------ */
  const PROFILE = {
    email: 'chukkaprasanna11@gmail.com',
    githubUsername: 'chukkaprasanna',
    roles: [
      'AI/ML Student',
      'Full-Stack Developer',
      'Generative AI Enthusiast',
      'RAG & Agentic AI Builder',
    ],
  };

  const SKILL_CATEGORIES = [
    'All',
    'Programming',
    'Frontend',
    'Backend',
    'AI / ML',
    'Databases',
    'Cloud & Tools',
  ];

  const SKILLS = [
    // Programming
    { name: 'Python', category: 'Programming', icon: 'python', color: '#3776AB' },
    { name: 'JavaScript', category: 'Programming', icon: 'javascript', color: '#F7DF1E' },
    { name: 'Java', category: 'Programming', icon: 'java', color: '#F89820' },

    // Frontend
    { name: 'React.js', category: 'Frontend', icon: 'react', color: '#61DAFB' },
    { name: 'HTML5', category: 'Frontend', icon: 'html', color: '#E34F26' },
    { name: 'CSS3', category: 'Frontend', icon: 'css', color: '#1572B6' },
    { name: 'Bootstrap', category: 'Frontend', icon: 'bootstrap', color: '#7952B3' },

    // Backend
    { name: 'Node.js', category: 'Backend', icon: 'node', color: '#339933' },
    { name: 'Express.js', category: 'Backend', icon: 'express', color: '#94A3B8' },
    { name: 'Flask', category: 'Backend', icon: 'flask', color: '#A78BFA' },
    { name: 'REST APIs & JWT', category: 'Backend', icon: 'jwt', color: '#D63AFF' },

    // AI / ML
    { name: 'LangChain', category: 'AI / ML', icon: 'langchain', color: '#34D399' },
    { name: 'RAG & FAISS', category: 'AI / ML', icon: 'database', color: '#38BDF8' },
    { name: 'Google Gemini API', category: 'AI / ML', icon: 'gemini', color: '#818CF8' },
    { name: 'Ollama (LLMs)', category: 'AI / ML', icon: 'sparkles', color: '#C084FC' },
    { name: 'Scikit-learn', category: 'AI / ML', icon: 'sklearn', color: '#F7931E' },
    { name: 'Pandas & NumPy', category: 'AI / ML', icon: 'pandas', color: '#60A5FA' },
    { name: 'OpenCV', category: 'AI / ML', icon: 'opencv', color: '#5C3EE8' },

    // Databases
    { name: 'SQL', category: 'Databases', icon: 'sql', color: '#38BDF8' },
    { name: 'MongoDB', category: 'Databases', icon: 'mongodb', color: '#47A248' },
    { name: 'PostgreSQL', category: 'Databases', icon: 'postgresql', color: '#4169E1' },

    // Cloud & Tools
    { name: 'AWS Cloud', category: 'Cloud & Tools', icon: 'aws', color: '#FF9900' },
    { name: 'Amazon S3', category: 'Cloud & Tools', icon: 'hardDrive', color: '#569A31' },
    { name: 'Amazon EC2', category: 'Cloud & Tools', icon: 'server', color: '#FF9900' },
    { name: 'Cloud Deployment', category: 'Cloud & Tools', icon: 'cloudUpload', color: '#38BDF8' },
    { name: 'Git & GitHub', category: 'Cloud & Tools', icon: 'git', color: '#F05032' },
    { name: 'Vite', category: 'Cloud & Tools', icon: 'vite', color: '#646CFF' },
    { name: 'Postman / Axios', category: 'Cloud & Tools', icon: 'postman', color: '#FF6C37' },
  ];

  const INTERNSHIPS = [
    {
      role: 'Agentic AI Intern',
      organization: 'CodeCraft',
      track: 'Agentic AI & LLM Systems',
      period: 'Internship Track',
      summary:
        'Focused on Agentic AI concepts and building practical, LLM-driven workflows that connect reasoning pipelines with real-world tools and structured outputs.',
      tags: ['Agentic AI', 'Generative AI', 'LLMs', 'Python'],
      accentClass: 'tl-accent-fuchsia',
    },
    {
      role: 'Python Full Stack Intern',
      organization: 'MSME',
      track: 'Full-Stack Web Engineering',
      period: 'Internship Track',
      summary:
        'Hands-on internship covering Python-based backend development, frontend web technologies, database integration, and end-to-end full-stack application workflows.',
      tags: ['Python', 'Full-Stack', 'Web Development', 'Databases'],
      accentClass: 'tl-accent-sky',
    },
    {
      role: 'AI Intern',
      organization: 'Dexterity AI',
      track: 'Artificial Intelligence & ML',
      period: 'Internship Track',
      summary:
        'Worked on applied artificial intelligence workflows—strengthening foundations in data preprocessing, model evaluation, and translating ML experiments into usable applications.',
      tags: ['Artificial Intelligence', 'Machine Learning', 'Python', 'Data Analysis'],
      accentClass: 'tl-accent-cyan',
    },
    {
      role: 'Cloud Computing Intern',
      organization: 'APSSDC',
      track: 'Cloud Technologies and AWS',
      period: 'Internship Track',
      summary:
        'Completed a Cloud Computing Internship focused on Cloud Technologies and AWS—learning Amazon S3 storage, Amazon EC2 instances, and cloud application deployment.',
      tags: ['AWS', 'Amazon S3', 'Amazon EC2', 'Cloud Deployment'],
      accentClass: 'tl-accent-purple-sky',
    },
  ];

  const PROJECT_CATEGORIES = [
    'All',
    'AI / GenAI',
    'Full-Stack',
    'Machine Learning',
    'Cloud / IoT',
  ];

  const PROJECTS = [
    {
      id: 'skyle',
      title: 'SKYLE',
      subtitle: 'MERN Freelancer Marketplace',
      category: 'Full-Stack',
      previewType: 'skyle',
      githubUrl: 'https://github.com/Saitej751/skyle-V1',
      summary:
        'Full-stack marketplace connecting clients and freelancers with role-based JWT authentication, project CRUD management, proposal bidding workflows, and a freelancer analytics dashboard.',
      architecture: [
        'Client (React.js + React Router DOM + Axios + Bootstrap) communicates with modular REST endpoints.',
        'Express.js & Node.js server organized into clean config, controllers, middleware, models, and routes.',
        'MongoDB & Mongoose ODM persist three core collections: Users, Projects, and Proposals.',
        'JWT & BcryptJS power encrypted password storage and role-based access (Client / Freelancer).',
      ],
      features: [
        'User registration, login, password hashing, and JWT-based role authorization (Client / Freelancer).',
        'Full project lifecycle: create, browse, view single project, update, and delete listings.',
        'Proposal bidding module allowing freelancers to submit proposals and clients to accept or reject bids.',
        'Freelancer dashboard tracking total, accepted, rejected, and pending proposals.',
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'BcryptJS', 'Axios', 'Bootstrap'],
    },
    {
      id: 'hireprep-ai',
      title: 'HirePrep AI',
      subtitle: 'AI Interview Preparation Platform',
      category: 'AI / GenAI',
      previewType: 'hireprep',
      githubUrl: 'https://github.com/chukkaprasanna/HirePrep_ai',
      summary:
        'Web-based interview prep platform featuring aptitude tests, technical rounds, and AI-driven mock interviews that evaluate voice responses, facial expressions, posture, and confidence.',
      architecture: [
        'Flask REST backend with CORS and PostgreSQL (psycopg2) persists aptitude, coding, and interview question banks.',
        'Integrates SambaNova API and local Ollama (llava-llama3:8b) for structured JSON question generation and multimodal analysis.',
        'OpenCV + SoundDevice capture live video and audio (camicco.py) paired with SpeechRecognition and TextBlob.',
        'Dedicated confidence evaluator (photo.py) reviews posture, eye contact, facial expression, and appearance.',
      ],
      features: [
        'Tailored 30-MCQ aptitude generator (12 Quant, 12 Logical, 6 Verbal) calibrated by company, role, skills, and package.',
        'Technical rounds, coding question storage, signup/login, profile, and career preparation pages.',
        'Voice and video mock interview recording with transcript and sentiment analysis.',
        'Multimodal image-based confidence scoring returning structured posture and expression feedback.',
      ],
      techStack: ['Python', 'Flask', 'PostgreSQL', 'Ollama', 'SambaNova API', 'OpenCV', 'SpeechRecognition', 'TextBlob', 'HTML / CSS'],
    },
    {
      id: 'college-rag',
      title: 'College RAG-Based Query System',
      subtitle: 'AI-Powered College Document Chatbot',
      category: 'AI / GenAI',
      previewType: 'rag',
      githubUrl: 'https://github.com/chukkaprasanna/college-rag-chatbot',
      summary:
        'Developed an AI-powered college query system using Retrieval-Augmented Generation (RAG) to provide accurate, context-aware answers from college documents. It simplifies information access through intelligent document retrieval and AI-generated responses.',
      architecture: [
        'Ingests core college PDF documents (Academic_Policy.pdf, Attendance_Rules.pdf, Hostel_Rules.pdf, Library_Rules.pdf, Placement_Guidelines.pdf, Student_Handbook.pdf) via loader.py.',
        'Splits documents into semantic chunks (splitter.py) and builds dense vector embeddings (embeddings.py) stored in index.faiss / index.pkl.',
        'Retrieves the most relevant document context (retriever.py) using semantic search to ground LLM responses.',
        'Combines retrieved context with structured prompts (prompts.py, rag.py) for accurate, context-aware answers.',
      ],
      features: [
        'Context-aware Q&A across academic policies, attendance rules, hostel rules, library rules, placements, and the student handbook.',
        'Intelligent semantic document retrieval backed by vector indexing (index.faiss).',
        'Modular Python architecture with dedicated scripts for loading, splitting, embedding, retrieval, prompting, and testing.',
      ],
      techStack: ['Python', 'RAG', 'LLMs', 'Semantic Search'],
    },
    {
      id: 'churn-prediction',
      title: 'Customer Churn Prediction',
      subtitle: 'ML Classification & Tuning Pipeline',
      category: 'Machine Learning',
      previewType: 'churn',
      githubUrl: 'https://github.com/chukkaprasanna/churn_prediction',
      summary:
        'Machine learning workflow analyzing customer behavior to flag churn risk using preprocessing, feature scaling, cross-validated hyperparameter tuning, and classification metrics.',
      architecture: [
        'Loads Churn_Modelling.csv with Pandas, checks and drops missing values cleanly.',
        'Encodes categorical features (Geography, Gender) via LabelEncoder and splits 80/20 train-test sets.',
        'Applies StandardScaler normalization before training K-Nearest Neighbors classification.',
        'Runs 5-fold GridSearchCV across neighbor count, weights, algorithm, distance metric, and Minkowski power p.',
      ],
      features: [
        'Comprehensive hyperparameter grid search (n_neighbors, weights, algorithm, metric, p) with parallel execution.',
        'Evaluates best estimator using Confusion Matrix, Accuracy Score, and full Classification Report.',
        'Repository README outlines broader classification framing including Logistic Regression and Random Forest.',
      ],
      techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'KNN', 'GridSearchCV'],
    },
    {
      id: 'smart-refrigerator',
      title: 'Smart Refrigerator',
      subtitle: 'IoT-Inspired Smart Inventory App',
      category: 'Cloud / IoT',
      previewType: 'fridge',
      githubUrl: 'https://github.com/chukkaprasanna/Smart_Refridgerator',
      summary:
        'IoT-based smart appliance web application concept designed to monitor food storage, track expiry dates, surface real-time inventory updates, send low-supply alerts, and suggest recipes.',
      architecture: [
        'Multi-page responsive frontend covering authentication, fridge overview, inventory tracking, and recipe ideas.',
        'Modular views for adding items, monitoring food freshness/expiry, and reviewing appliance information.',
        'Structured as a clean lightweight web interface ready to integrate with real IoT sensor feeds.',
      ],
      features: [
        'Inventory dashboard for tracking stored food items and monitoring expiry timelines.',
        'Recipe suggestion module tailored around items currently available inside the fridge.',
        'Low-stock alert workflow aimed at reducing food waste and simplifying kitchen management.',
        'Clean login, registration, item entry, and appliance info pages.',
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'IoT Concept'],
    },
    {
      id: 'college-events-aws',
      title: 'College Event Management',
      subtitle: 'AWS Cloud-Powered Campus Platform',
      category: 'Cloud / IoT',
      previewType: 'aws',
      githubUrl: 'https://github.com/chukkaprasanna/college_event_management-aws-cloud-app-',
      summary:
        'Cloud-based college event platform leveraging AWS to streamline event creation, student registration, notifications, scheduling, and reliable data storage across campus categories.',
      architecture: [
        'Event category portals organized across Culturals, Hackathons, Sports, and Workshops.',
        'Frontend authentication and registration flows built with modular HTML, CSS, and JavaScript.',
        'Designed around AWS cloud services for scalability, accessibility, notifications, and data storage.',
      ],
      features: [
        'Dedicated category browsing for campus culturals, hackathons, sports events, and workshops.',
        'Event creation, student registration, scheduling, and dashboard management views.',
        'User sign-up and login interfaces supporting streamlined campus event coordination.',
      ],
      techStack: ['AWS Cloud', 'HTML5', 'CSS3', 'JavaScript'],
    },
  ];

  const ACHIEVEMENTS = [
    {
      metric: '9.11',
      suffix: '/ 10',
      title: 'Academic Excellence in AI & ML',
      detail: 'Consistent high CGPA in B.Tech CSE (AI & ML) at NSRIT.',
      icon: 'trophy',
      gradient: 'linear-gradient(135deg, #a855f7, #a78bfa)',
    },
    {
      metric: '4',
      suffix: '',
      title: 'Technical Internships Completed',
      detail: 'CodeCraft (Agentic AI), MSME (Python Full Stack), Dexterity AI, and APSSDC (AWS Cloud).',
      icon: 'briefcase',
      gradient: 'linear-gradient(135deg, #38bdf8, #3b82f6)',
    },
    {
      metric: '6',
      suffix: '',
      title: 'Featured Full-Stack & AI Builds',
      detail: 'Spanning MERN marketplaces, RAG chatbots, ML tuning, IoT concepts, and AWS.',
      icon: 'rocket',
      gradient: 'linear-gradient(135deg, #e879f9, #a855f7)',
    },
  ];

  const CERTIFICATIONS = [
    {
      title: 'Agentic AI Internship',
      issuer: 'CodeCraft',
      category: 'Generative AI / Agents',
      status: 'Internship Track',
    },
    {
      title: 'Python Full Stack Internship',
      issuer: 'MSME',
      category: 'Full-Stack Engineering',
      status: 'Internship Track',
    },
    {
      title: 'Artificial Intelligence Internship',
      issuer: 'Dexterity AI',
      category: 'AI & Machine Learning',
      status: 'Internship Track',
    },
    {
      title: 'Cloud Computing Internship – Cloud Technologies and AWS',
      issuer: 'APSSDC',
      category: 'Cloud & AWS',
      status: 'Internship Track',
    },
  ];

  const FALLBACK_GH_REPOS = [
    {
      name: 'college-rag-chatbot',
      language: 'Python',
      html_url: 'https://github.com/chukkaprasanna/college-rag-chatbot',
      description: 'AI-powered college query system using RAG, LLMs, and semantic search over college documents.',
    },
    {
      name: 'HirePrep_ai',
      language: 'Python',
      html_url: 'https://github.com/chukkaprasanna/HirePrep_ai',
      description: 'AI interview preparation platform with aptitude tests, voice, and vision analysis.',
    },
    {
      name: 'churn_prediction',
      language: 'Python',
      html_url: 'https://github.com/chukkaprasanna/churn_prediction',
      description: 'Customer churn prediction pipeline with preprocessing and GridSearchCV tuning.',
    },
    {
      name: 'Credexa',
      language: 'JavaScript',
      html_url: 'https://github.com/chukkaprasanna/Credexa',
      description: 'AI-driven dynamic underwriting using alternative data.',
    },
  ];

  /* ------------------------------------------------------------------------
     3. Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     4. Project Visual Preview Generator
     ------------------------------------------------------------------------ */
  function buildProjectPreview(type, title) {
    if (type === 'skyle') {
      return `
        <div class="preview-box preview-skyle">
          <div class="pv-glow" style="right:-36px;top:-36px;width:144px;height:144px;background:rgba(168,85,247,0.34)"></div>
          <div class="pv-glow" style="left:-30px;bottom:0;width:128px;height:128px;background:rgba(14,165,233,0.28)"></div>
          <div class="pv-top">
            <span class="preview-pill">${icon('briefcase')} MERN Marketplace</span>
            <span style="font-family:var(--font-mono);font-size:10px;color:#6ee7b7;background:rgba(16,185,129,0.16);padding:2px 8px;border-radius:999px">JWT Auth</span>
          </div>
          <div class="pv-mid pv-stat-grid">
            <div class="pv-stat"><strong>Submit</strong><span>Proposals</span></div>
            <div class="pv-stat sky"><strong>CRUD</strong><span>Projects</span></div>
            <div class="pv-stat emerald"><strong>2 Types</strong><span>Roles</span></div>
          </div>
          <div class="pv-bot pv-bar">
            <span>${escapeHtml(title)} Dashboard</span>
            <div class="pv-dots">
              <span style="width:30px;background:rgba(192,132,252,0.85)"></span>
              <span style="width:18px;background:rgba(56,189,248,0.85)"></span>
              <span style="width:12px;background:rgba(52,211,153,0.85)"></span>
            </div>
          </div>
        </div>
      `;
    }

    if (type === 'hireprep') {
      const heights = [32, 58, 86, 46, 94, 68, 42, 78, 52, 90, 62, 38, 72, 48];
      return `
        <div class="preview-box preview-hireprep">
          <div class="pv-glow" style="right:16px;top:16px;width:128px;height:128px;background:rgba(217,70,239,0.28)"></div>
          <div class="pv-glow" style="left:0;bottom:0;width:144px;height:96px;background:rgba(14,165,233,0.26)"></div>
          <div class="pv-top">
            <span class="preview-pill">${icon('mic')} Mock Interview AI</span>
            <span class="pv-mono">llava-llama3:8b</span>
          </div>
          <div class="pv-mid pv-wave">
            ${heights.map((h) => `<span style="height:${h}%"></span>`).join('')}
          </div>
          <div class="pv-bot pv-mini-grid">
            <span style="color:#e9d5ff">Aptitude</span>
            <span style="color:#bae6fd">Voice + NLP</span>
            <span style="color:#f5d0fe">Vision CV</span>
          </div>
        </div>
      `;
    }

    if (type === 'rag') {
      const nodes = [
        { ic: 'fileText', label: 'PDFs' },
        { ic: 'sparkles', label: 'MiniLM' },
        { ic: 'activity', label: 'FAISS' },
        { ic: 'bot', label: 'Gemini' },
      ];
      return `
        <div class="preview-box preview-rag">
          <div class="pv-glow" style="left:-24px;top:-32px;width:144px;height:144px;background:rgba(34,211,238,0.26)"></div>
          <div class="pv-glow" style="right:0;bottom:0;width:144px;height:144px;background:rgba(168,85,247,0.28)"></div>
          <div class="pv-top">
            <span class="preview-pill">${icon('bot')} RAG Pipeline</span>
            <span style="font-family:var(--font-mono);font-size:10px;color:#d8b4fe">Semantic Search</span>
          </div>
          <div class="pv-mid rag-flow">
            ${nodes.map((n, i) => `<div class="rag-node"><span class="rag-icon">${icon(n.ic)}</span><span>${n.label}</span></div>${i < nodes.length - 1 ? '<span class="rag-line"></span>' : ''}`).join('')}
          </div>
          <div class="pv-bot pv-bar">
            <span>&gt; context-aware college document Q&amp;A</span>
          </div>
        </div>
      `;
    }

    if (type === 'churn') {
      return `
        <div class="preview-box preview-churn">
          <div class="pv-glow" style="right:0;top:-24px;width:144px;height:144px;background:rgba(59,130,246,0.32)"></div>
          <div class="pv-top">
            <span class="preview-pill">${icon('trendingDown')} ML Classification</span>
            <span style="font-family:var(--font-mono);font-size:10px;color:#c7d2fe">GridSearchCV</span>
          </div>
          <div class="pv-mid">
            <svg viewBox="0 0 280 80" fill="none" style="width:100%;height:76px">
              <defs>
                <linearGradient id="churnAreaStatic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45" />
                  <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 68 C40 60, 60 28, 100 34 C140 40, 165 14, 210 22 C240 28, 260 12, 280 8 L280 80 L0 80 Z" fill="url(#churnAreaStatic)" />
              <path d="M0 68 C40 60, 60 28, 100 34 C140 40, 165 14, 210 22 C240 28, 260 12, 280 8" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" />
              <circle cx="100" cy="34" r="3.5" fill="#c084fc" />
              <circle cx="210" cy="22" r="3.5" fill="#38bdf8" />
            </svg>
          </div>
          <div class="pv-bot" style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:10px;color:#cbd5e1">
            <span>StandardScaler + LabelEncoder</span>
            <span style="color:#67e8f9">cv=5</span>
          </div>
        </div>
      `;
    }

    if (type === 'fridge') {
      return `
        <div class="preview-box preview-fridge">
          <div class="pv-glow" style="right:-32px;bottom:0;width:144px;height:144px;background:rgba(16,185,129,0.28)"></div>
          <div class="pv-top">
            <span class="preview-pill">${icon('refrigerator')} Smart Appliance</span>
            <span style="font-family:var(--font-mono);font-size:10px;color:#a5f3fc">IoT Concept</span>
          </div>
          <div class="pv-mid pv-two-grid">
            <div class="pv-card-sm"><small>Freshness</small><div>Expiry Alerts</div></div>
            <div class="pv-card-sm cyan"><small>Inventory</small><div>Low-Stock Sync</div></div>
          </div>
          <div class="pv-bot pv-bar">
            <span>Recipe Suggestions</span>
            <span style="color:#6ee7b7">Available Items</span>
          </div>
        </div>
      `;
    }

    return `
      <div class="preview-box preview-aws">
        <div class="pv-glow" style="left:24px;top:8px;width:144px;height:144px;background:rgba(245,158,11,0.24)"></div>
        <div class="pv-glow" style="right:0;bottom:0;width:144px;height:144px;background:rgba(14,165,233,0.26)"></div>
        <div class="pv-top">
          <span class="preview-pill">${icon('cloud')} AWS Cloud App</span>
          <span class="pv-mono">Campus Events</span>
        </div>
        <div class="pv-mid pv-aws-grid">
          <div class="pv-aws-item"><span>Culturals</span><i></i></div>
          <div class="pv-aws-item"><span>Hackathons</span><i></i></div>
          <div class="pv-aws-item"><span>Sports</span><i></i></div>
          <div class="pv-aws-item"><span>Workshops</span><i></i></div>
        </div>
        <div class="pv-bot" style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:10px;color:#cbd5e1">
          <span>Registration &amp; Scheduling</span>
          <span style="color:#fcd34d">AWS Ready</span>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     5. Theme Toggle (Dark / Light persisted in localStorage safely)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const root = document.documentElement;
    const btn = document.getElementById('theme-toggle');

    function applyTheme(mode) {
      if (mode === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      if (btn) {
        btn.innerHTML = `<span>${icon(mode === 'dark' ? 'sun' : 'moon')}</span>`;
        btn.setAttribute('aria-label', `Switch to ${mode === 'dark' ? 'light' : 'dark'} theme`);
      }
      try {
        window.localStorage.setItem('prasanna-theme', mode);
      } catch (err) {
        // Ignore storage errors in strict privacy browsers
      }
    }

    let saved = 'dark';
    try {
      const v = window.localStorage.getItem('prasanna-theme');
      if (v === 'light' || v === 'dark') saved = v;
    } catch (err) {
      saved = 'dark';
    }
    applyTheme(saved);

    if (btn) {
      btn.addEventListener('click', () => {
        applyTheme(root.classList.contains('dark') ? 'light' : 'dark');
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Header Scroll State, Progress Bar, Scroll Spy & Mobile Menu
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const progress = document.getElementById('scroll-progress');
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileIcon = document.getElementById('mobile-menu-icon');
    const sections = ['home', 'about', 'education', 'skills', 'internships', 'projects', 'achievements', 'profiles', 'contact'];
    const navLinks = document.querySelectorAll('[data-nav]');
    let menuOpen = false;

    function setMenu(open) {
      menuOpen = open;
      if (mobileDrawer) mobileDrawer.hidden = !open;
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', String(open));
      if (mobileIcon) mobileIcon.innerHTML = icon(open ? 'x' : 'menu');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (mobileToggle) {
      mobileToggle.addEventListener('click', () => setMenu(!menuOpen));
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (menuOpen) setMenu(false);
      });
    });

    function onScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('scrolled', scrollY > 24);

      if (progress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
        progress.style.transform = `scaleX(${pct})`;
      }

      const spyPos = scrollY + 140;
      let activeId = 'home';
      for (let i = 0; i < sections.length; i += 1) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= spyPos) {
          activeId = sections[i];
        }
      }

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-nav') === activeId);
      });
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && menuOpen) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------------
     7. Hero Cycling Roles
     ------------------------------------------------------------------------ */
  function initCyclingRoles() {
    const el = document.getElementById('cycling-role');
    if (!el) return;
    let idx = 0;
    window.setInterval(() => {
      el.classList.add('fade-out');
      window.setTimeout(() => {
        idx = (idx + 1) % PROFILE.roles.length;
        el.textContent = PROFILE.roles[idx];
        el.classList.remove('fade-out');
        el.classList.add('fade-in');
      }, 260);
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     8. Render Skills with Interactive Category Filters
     ------------------------------------------------------------------------ */
  function initSkills() {
    const tabsEl = document.getElementById('skill-tabs');
    const gridEl = document.getElementById('skills-grid');
    if (!tabsEl || !gridEl) return;
    let active = 'All';

    function renderSkills() {
      const list = active === 'All' ? SKILLS : SKILLS.filter((s) => s.category === active);
      gridEl.innerHTML = list
        .map(
          (skill) => `
          <div class="skill-card glass-panel">
            <div class="skill-icon" style="color:${skill.color}">${icon(skill.icon)}</div>
            <div class="min-w-0">
              <p class="skill-name">${escapeHtml(skill.name)}</p>
              <p class="skill-cat">${escapeHtml(skill.category)}</p>
            </div>
          </div>
        `
        )
        .join('');
    }

    function renderTabs() {
      tabsEl.innerHTML = SKILL_CATEGORIES.map(
        (cat) => `
        <button type="button" role="tab" aria-selected="${cat === active}" class="filter-tab ${cat === active ? 'active' : ''}" data-skill-cat="${escapeHtml(cat)}">
          ${escapeHtml(cat)}
        </button>
      `
      ).join('');

      tabsEl.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          active = btn.getAttribute('data-skill-cat');
          renderTabs();
          renderSkills();
        });
      });
    }

    renderTabs();
    renderSkills();
  }

  /* ------------------------------------------------------------------------
     9. Render Internships Timeline
     ------------------------------------------------------------------------ */
  function initInternships() {
    const listEl = document.getElementById('internships-list');
    if (!listEl) return;

    listEl.innerHTML = INTERNSHIPS.map((item, idx) => {
      const side = idx % 2 === 0 ? 'left' : 'right';
      return `
        <div class="timeline-item reveal" style="--delay:${idx * 0.08}s">
          <div class="timeline-node ${item.accentClass}">
            <div class="tl-node-inner">${icon('briefcase')}</div>
          </div>
          <div class="timeline-card-slot ${side}">
            <div class="timeline-card glass-panel">
              <div class="timeline-accent-bar ${item.accentClass}"></div>
              <div class="tl-meta">
                <span class="tl-track"><span class="icon-xs">${icon('sparkles')}</span>${escapeHtml(item.track)}</span>
                <span class="tl-period"><span class="icon-xs">${icon('calendar')}</span>${escapeHtml(item.period)}</span>
              </div>
              <h3 class="tl-role">${escapeHtml(item.role)}</h3>
              <p class="tl-org gradient-text">${escapeHtml(item.organization)}</p>
              <p class="tl-summary">${escapeHtml(item.summary)}</p>
              <div class="tag-row">
                ${item.tags.map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     10. Render Projects, Category Filters & Accessible Architecture Modal
     ------------------------------------------------------------------------ */
  function initProjects() {
    const tabsEl = document.getElementById('project-tabs');
    const gridEl = document.getElementById('projects-grid');
    const modal = document.getElementById('project-modal');
    const modalPreview = document.getElementById('modal-preview');
    const modalBody = document.getElementById('modal-body');
    const modalCloseX = document.getElementById('modal-close-x');
    if (!tabsEl || !gridEl) return;

    let active = 'All';

    function closeModal() {
      if (!modal) return;
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    function openModal(projectId) {
      const p = PROJECTS.find((item) => item.id === projectId);
      if (!p || !modal || !modalPreview || !modalBody) return;

      modalPreview.innerHTML = buildProjectPreview(p.previewType, p.title);
      modalBody.innerHTML = `
        <div>
          <div class="modal-badges">
            <span class="modal-cat-pill">${escapeHtml(p.category)}</span>
            <span class="badge-verified">Verified Repository</span>
          </div>
          <h3 id="modal-title" class="modal-title">${escapeHtml(p.title)}</h3>
          <p class="modal-subtitle gradient-text">${escapeHtml(p.subtitle)}</p>
          <p class="modal-summary">${escapeHtml(p.summary)}</p>
        </div>

        <div>
          <p class="micro-label with-icon"><span class="icon-xs purple">${icon('checkCircle2')}</span><span>Key Features</span></p>
          <ul class="modal-list">
            ${p.features.map((f) => `<li><span class="modal-bullet"></span><span>${escapeHtml(f)}</span></li>`).join('')}
          </ul>
        </div>

        <div>
          <p class="micro-label with-icon"><span class="icon-xs sky">${icon('layers')}</span><span>Implementation &amp; Architecture</span></p>
          <div class="modal-arch-list">
            ${p.architecture.map((step, i) => `<div class="modal-arch-step"><span class="modal-step-num">0${i + 1}</span><span>${escapeHtml(step)}</span></div>`).join('')}
          </div>
        </div>

        <div>
          <p class="micro-label with-icon"><span class="icon-xs purple">${icon('cpu')}</span><span>Tech Stack</span></p>
          <div class="pill-wrap">
            ${p.techStack.map((t) => `<span class="modal-tech-pill">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>

        <div class="modal-footer">
          <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding:10px 20px;border-radius:12px">
            <span class="icon-sm">${icon('github')}</span>
            <span>View on GitHub</span>
            <span class="icon-xs">${icon('externalLink')}</span>
          </a>
          <button type="button" id="modal-close-btn" class="btn-glass glass-panel" style="padding:10px 18px;border-radius:12px">Close</button>
        </div>
      `;

      const footClose = document.getElementById('modal-close-btn');
      if (footClose) footClose.addEventListener('click', closeModal);

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    if (modalCloseX) modalCloseX.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
    });

    function renderProjects() {
      const list = active === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === active);
      gridEl.innerHTML = list
        .map((p) => {
          const shownTags = p.techStack.slice(0, 4);
          const extra = p.techStack.length - shownTags.length;
          return `
          <article class="project-card glass-panel">
            <button type="button" class="project-preview-btn" data-open-project="${p.id}" aria-label="Open architecture details for ${escapeHtml(p.title)}">
              <div class="project-preview-scale">${buildProjectPreview(p.previewType, p.title)}</div>
            </button>
            <div class="project-body">
              <div class="project-meta">
                <span class="project-cat">${escapeHtml(p.category)}</span>
                <span class="badge-verified">Verified</span>
              </div>
              <h3 class="project-title">${escapeHtml(p.title)}</h3>
              <p class="project-sub">${escapeHtml(p.subtitle)}</p>
              <p class="project-summary">${escapeHtml(p.summary)}</p>
              <div class="tag-row">
                ${shownTags.map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join('')}
                ${extra > 0 ? `<span class="project-more">+${extra}</span>` : ''}
              </div>
              <div class="project-actions">
                <button type="button" class="btn-arch" data-open-project="${p.id}">
                  <span class="icon-xs">${icon('layers')}</span>
                  <span>Architecture</span>
                  <span class="icon-xs">${icon('arrowUpRight')}</span>
                </button>
                <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-code">
                  <span class="icon-xs">${icon('github')}</span>
                  <span>Code</span>
                </a>
              </div>
            </div>
          </article>
        `;
        })
        .join('');

      gridEl.querySelectorAll('[data-open-project]').forEach((el) => {
        el.addEventListener('click', () => openModal(el.getAttribute('data-open-project')));
      });
    }

    function renderTabs() {
      tabsEl.innerHTML = PROJECT_CATEGORIES.map(
        (cat) => `
        <button type="button" role="tab" aria-selected="${cat === active}" class="filter-tab ${cat === active ? 'active' : ''}" data-proj-cat="${escapeHtml(cat)}">
          ${escapeHtml(cat)}
        </button>
      `
      ).join('');

      tabsEl.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          active = btn.getAttribute('data-proj-cat');
          renderTabs();
          renderProjects();
        });
      });
    }

    renderTabs();
    renderProjects();
  }

  /* ------------------------------------------------------------------------
     11. Render Achievements & Certifications
     ------------------------------------------------------------------------ */
  function initAchievements() {
    const achGrid = document.getElementById('achievements-grid');
    const certGrid = document.getElementById('certs-grid');

    if (achGrid) {
      achGrid.innerHTML = ACHIEVEMENTS.map(
        (item, idx) => `
        <div class="ach-card glass-panel reveal" style="--delay:${idx * 0.08}s">
          <div class="ach-glow" style="background:${item.gradient}" aria-hidden="true"></div>
          <div class="ach-icon-wrap" style="background:${item.gradient}">
            <div class="ach-icon-inner">${icon(item.icon)}</div>
          </div>
          <div class="ach-metric-row">
            <span class="ach-metric gradient-text">${escapeHtml(item.metric)}</span>
            ${item.suffix ? `<span class="ach-suffix">${escapeHtml(item.suffix)}</span>` : ''}
          </div>
          <h3 class="ach-title">${escapeHtml(item.title)}</h3>
          <p class="ach-detail">${escapeHtml(item.detail)}</p>
        </div>
      `
      ).join('');
    }

    if (certGrid) {
      certGrid.innerHTML = CERTIFICATIONS.map(
        (cert) => `
        <div class="cert-card">
          <div>
            <span class="cert-cat"><span class="icon-xs">${icon('shieldCheck')}</span>${escapeHtml(cert.category)}</span>
            <h4 class="cert-title">${escapeHtml(cert.title)}</h4>
            <p class="cert-issuer gradient-text">${escapeHtml(cert.issuer)}</p>
          </div>
          <div class="cert-foot">
            <span>${escapeHtml(cert.status)}</span>
          </div>
        </div>
      `
      ).join('');
    }
  }

  /* ------------------------------------------------------------------------
     12. GitHub Live API Stats + Recent Repos (with Graceful Fallback)
     ------------------------------------------------------------------------ */
  function initGitHub() {
    const badgeEl = document.getElementById('gh-badge');
    const reposCountEl = document.getElementById('gh-repos-count');
    const followersCountEl = document.getElementById('gh-followers-count');
    const reposGrid = document.getElementById('gh-repos-grid');

    function renderRepos(repos) {
      if (!reposGrid) return;
      reposGrid.innerHTML = repos
        .slice(0, 4)
        .map(
          (repo) => `
          <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="repo-card">
            <div class="repo-head">
              <span class="repo-name">${escapeHtml(repo.name)}</span>
              <span class="icon-xs" style="color:var(--text-muted)">${icon('arrowUpRight')}</span>
            </div>
            ${repo.description ? `<p class="repo-desc">${escapeHtml(repo.description)}</p>` : ''}
            <div class="repo-lang">
              <span class="icon-xs">${icon('gitFork')}</span>
              <span>${escapeHtml(repo.language || 'Code')}</span>
            </div>
          </a>
        `
        )
        .join('');
    }

    renderRepos(FALLBACK_GH_REPOS);

    if (typeof fetch !== 'function') return;
    Promise.all([
      fetch(`https://api.github.com/users/${PROFILE.githubUsername}`),
      fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=4`),
    ])
      .then((responses) => {
        if (!responses[0].ok || !responses[1].ok) return null;
        return Promise.all([responses[0].json(), responses[1].json()]);
      })
      .then((data) => {
        if (!data) return;
        const user = data[0];
        const repos = data[1];
        if (reposCountEl && typeof user.public_repos === 'number') {
          reposCountEl.textContent = String(user.public_repos);
        }
        if (followersCountEl && typeof user.followers === 'number') {
          followersCountEl.textContent = String(user.followers);
        }
        if (Array.isArray(repos) && repos.length > 0) {
          renderRepos(repos);
        }
        if (badgeEl) badgeEl.textContent = 'Live API';
      })
      .catch(() => {
        // Keep verified snapshot silently
      });
  }

  /* ------------------------------------------------------------------------
     13. Contact Copy Email, Draft Mailto Form & Back-to-Top
     ------------------------------------------------------------------------ */
  function initContactAndFooter() {
    const copyBtn = document.getElementById('copy-email-btn');
    const copyIcon = document.getElementById('copy-email-icon');
    const form = document.getElementById('contact-form');
    const submitIcon = document.getElementById('submit-icon');
    const submitText = document.getElementById('submit-text');
    const topBtn = document.getElementById('back-to-top');
    const yearEl = document.getElementById('footer-year');

    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(PROFILE.email)
            .then(() => {
              if (copyIcon) copyIcon.innerHTML = icon('check');
              showToast('Email copied to clipboard!');
              window.setTimeout(() => {
                if (copyIcon) copyIcon.innerHTML = icon('copy');
              }, 2400);
            })
            .catch(() => showToast('Email: ' + PROFILE.email));
        } else {
          showToast('Email: ' + PROFILE.email);
        }
      });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const subjectVal = form.subject.value.trim();
        const message = form.message.value.trim();

        const subject = encodeURIComponent(subjectVal || `Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Hi Prasanna,\n\n${message}\n\nBest regards,\n${name}\n${email}`);
        window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

        if (submitIcon) submitIcon.innerHTML = icon('check');
        if (submitText) submitText.textContent = 'Draft Ready';
        showToast('Opening your email client with the draft message!');
        window.setTimeout(() => {
          if (submitIcon) submitIcon.innerHTML = icon('send');
          if (submitText) submitText.textContent = 'Send Message';
        }, 4000);
      });
    }

    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     14. Scroll Reveal Animations & CGPA Radial Ring Trigger
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const revealEls = document.querySelectorAll('.reveal');
    const cgpaRing = document.getElementById('cgpa-progress');

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      if (cgpaRing) cgpaRing.classList.add('animated');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));

    if (cgpaRing) {
      const ringObs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            cgpaRing.classList.add('animated');
            ringObs.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      ringObs.observe(cgpaRing);
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateIcons(document);
    initTheme();
    initNavigation();
    initCyclingRoles();
    initSkills();
    initInternships();
    initProjects();
    initAchievements();
    initGitHub();
    initContactAndFooter();
    initScrollReveals();
  });
})();
