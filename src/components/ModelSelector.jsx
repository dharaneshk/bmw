import React, { useState } from 'react';
import './ModelSelector.css';

const carData = {
  Petrol: [
    {
      id: 'p1',
      name: 'BMW 3 Series Gran Limousine',
      tagline: 'Iconic Executive Sports Sedan',
      description: 'The BMW 3 Series Gran Limousine offers extended rear legroom combined with legendary BMW rear-wheel-drive dynamics. Powered by a 2.0L TwinPower Turbo petrol engine, it integrates the BMW Curved Display and a luxury ambient interior.',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '2.0L Turbo I4', power: '258 HP', acceleration: '0-100 in 6.2s', speed: '250 km/h' },
      variants: ['330Li M Sport', '320Li Luxury Line', '330Li Iconic Edition']
    },
    {
      id: 'p2',
      name: 'BMW M5 Sedan',
      tagline: 'High-Performance Hybrid Motorsport',
      description: 'The BMW M5 combines a Twin-Turbo V8 engine with an advanced electric motor setup. Delivering explosive power output through the xDrive All-Wheel Drive system, it offers pure track capability with four-door luxury.',
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '4.4L V8 Hybrid', power: '727 HP', acceleration: '0-100 in 3.5s', speed: '305 km/h' },
      variants: ['M5 Standard', 'M5 Competition Package']
    },
    {
      id: 'p3',
      name: 'BMW X5 xDrive40i',
      tagline: 'Dominant Luxury SAV',
      description: 'A benchmark in the luxury Sports Activity Vehicle segment. Featuring adaptive air suspension, xDrive intelligent AWD, and a silky-smooth six-cylinder inline engine with 48V mild-hybrid technology.',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '3.0L Turbo I6', power: '381 HP', acceleration: '0-100 in 5.4s', speed: '243 km/h' },
      variants: ['xDrive40i M Sport', 'xDrive40i xLine']
    },
    {
      id: 'p4',
      name: 'BMW 320d ',
      tagline: 'Dominant Luxury SAV',
      description: 'A benchmark in the luxury Sports Activity Vehicle segment. Featuring adaptive air suspension, xDrive intelligent AWD, and a silky-smooth six-cylinder inline engine with 48V mild-hybrid technology.',
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/135697/m340i-exterior-right-front-three-quarter-5.png?isig=0&q=80',
      specs: { engine: '3.0L Turbo I6', power: '381 HP', acceleration: '0-100 in 5.4s', speed: '243 km/h' },
      variants: ['xDrive40i M Sport', 'xDrive40i xLine']
    },
    {
      id: 'p5',
      name: 'BMW 2 series',
      tagline: 'Dominant Luxury SAV',
      description: 'A benchmark in the luxury Sports Activity Vehicle segment. Featuring adaptive air suspension, xDrive intelligent AWD, and a silky-smooth six-cylinder inline engine with 48V mild-hybrid technology.',
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/205930/2-series-gran-coupe-exterior-right-front-three-quarter-4.png?isig=0&q=80',
      specs: { engine: '3.0L Turbo I6', power: '381 HP', acceleration: '0-100 in 5.4s', speed: '243 km/h' },
      variants: ['xDrive40i M Sport', 'xDrive40i xLine']
    },
    {
      id: 'p6',
      name: 'BMW X1',
      tagline: 'Dominant Luxury SAV',
      description: 'A benchmark in the luxury Sports Activity Vehicle segment. Featuring adaptive air suspension, xDrive intelligent AWD, and a silky-smooth six-cylinder inline engine with 48V mild-hybrid technology.',
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/140591/x1-exterior-right-front-three-quarter-8.png?isig=0&q=80',
      specs: { engine: '3.0L Turbo I6', power: '381 HP', acceleration: '0-100 in 5.4s', speed: '243 km/h' },
      variants: ['xDrive40i M Sport', 'xDrive40i xLine']
    },
    {
      id: 'p7',
      name: 'BMW X7',
      tagline: 'Dominant Luxury SAV',
      description: 'A benchmark in the luxury Sports Activity Vehicle segment. Featuring adaptive air suspension, xDrive intelligent AWD, and a silky-smooth six-cylinder inline engine with 48V mild-hybrid technology.',
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/136217/x7-exterior-right-front-three-quarter-10.png?isig=0&q=80',
      specs: { engine: '3.0L Turbo I6', power: '381 HP', acceleration: '0-100 in 5.4s', speed: '243 km/h' },
      variants: ['xDrive40i M Sport', 'xDrive40i xLine']
    },
    {
      id: 'p8',
      name: 'BMW X5',
      tagline: 'Dominant Luxury SAV',
      description: 'A benchmark in the luxury Sports Activity Vehicle segment. Featuring adaptive air suspension, xDrive intelligent AWD, and a silky-smooth six-cylinder inline engine with 48V mild-hybrid technology.',
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/152681/x5-exterior-right-front-three-quarter-7.png?isig=0&q=80',
      specs: { engine: '3.0L Turbo I6', power: '381 HP', acceleration: '0-100 in 5.4s', speed: '243 km/h' },
      variants: ['xDrive40i M Sport', 'xDrive40i xLine']
    },
    {
      id: 'p9',
      name: 'BMW X3',
      tagline: 'Dominant Luxury SAV',
      description: 'A benchmark in the luxury Sports Activity Vehicle segment. Featuring adaptive air suspension, xDrive intelligent AWD, and a silky-smooth six-cylinder inline engine with 48V mild-hybrid technology.',
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/179903/x3-exterior-right-front-three-quarter-8.png?isig=0&q=80',
      specs: { engine: '3.0L Turbo I6', power: '381 HP', acceleration: '0-100 in 5.4s', speed: '243 km/h' },
      variants: ['xDrive40i M Sport', 'xDrive40i xLine']
    },
    {
      id: 'p6',
      name: 'BMW X1',
      tagline: 'Dominant Luxury SAV',
      description: 'A benchmark in the luxury Sports Activity Vehicle segment. Featuring adaptive air suspension, xDrive intelligent AWD, and a silky-smooth six-cylinder inline engine with 48V mild-hybrid technology.',
      image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/140591/x1-exterior-right-front-three-quarter-8.png?isig=0&q=80',
      specs: { engine: '3.0L Turbo I6', power: '381 HP', acceleration: '0-100 in 5.4s', speed: '243 km/h' },
      variants: ['xDrive40i M Sport', 'xDrive40i xLine']
    }
  ],
  Diesel: [
    {
      id: 'd1',
      name: 'BMW 7 Series 740d xDrive',
      tagline: 'Flagship Luxury Diesel',
      description: 'The BMW 740d xDrive brings unmatched grand touring efficiency. Highlighted by Swarovski crystal headlights, Executive Lounge seating, and an optional 31.3-inch 8K BMW Theatre Screen in the rear.',
      image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '3.0L Turbo Diesel', power: '313 HP', acceleration: '0-100 in 5.8s', speed: '250 km/h' },
      variants: ['740d M Sport', '740d Design Pure Excellence']
    },
    {
      id: 'd2',
      name: 'BMW X7 xDrive40d',
      tagline: 'Presidential 7-Seater SAV',
      description: 'The ultimate 3-row luxury flagship SAV. Offers immense road presence, Sky Lounge panoramic sunroof, air suspension, and high-torque diesel performance built for effortless cruising.',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80',
      specs: { engine: '3.0L Turbo Diesel', power: '340 HP', acceleration: '0-100 in 6.1s', speed: '245 km/h' },
      variants: ['xDrive40d M Sport', 'xDrive40d DPE Signature']
    }
  ],
  Electric: [
    {
      id: 'e1',
      name: 'BMW i7 xDrive60',
      tagline: 'Ultra-Luxury All-Electric Flagship',
      description: 'Representing BMW’s vision of electric luxury, the i7 xDrive60 pairs dual electric motors with a 101.7 kWh battery pack, offering up to 625 km of quiet, effortless zero-emission range.',
      image: 'data:image/webp;base64,UklGRqoPAABXRUJQVlA4IJ4PAABwTACdASoMAZQAPplGnEslo68lJbIrweATCWc7fPHk74Ne9QhKKrV5R/WvEHz9fM9yTBH9b4G/bNIqyX+UeT//Jd9H36u0f8DxtvrP/F/v/smfaecf9J6FOGZ9M6Y3/N8v31zwSv3I9nr9jDUUvQRjqPuEmjJ5BgEhmVQT9b6ZArWm/W3YQyOhKBSD7j9Cv1RL/ZICRPjcfVlrB39A8s4ttFFVUhU4/HlH68T/YqpDtY8ObS9lSPZPzPQYSEoiH100nitF5S+vigUAHW4D2/JYOxPKb52QDwLpONdOAl9rdZ+kimtR5C0NLoQAQyqVbmJKEr4Z6Fe0JUwgoEINW3T79qExzpw9gKMKs18fgU4gjGANefuJJL5opGQuug9PoStRQb7LN079M1ccul3rpy/yN1tsm8zEF9x7Dg3abLsayWR72MpX14oF3Rrc763HeqbHK8yF6TpZCQHn8x8tFl1FzBIq8ADmMoyCs9AMhOpDL/CIfHjlaeoIvQn/gxmdogGyfgpfTAWmpLlQ2v5PvKZyzeZu2e1Sm/cApO/I/KGkzzLyFjxlxfpk+iHO2dwovZ1UytebQMIvZcq5ifFDNLXmzMp7+5ejuXn4ml+MV9DLD3066mEDIXmaQp49ixpUp3/RbUQVd3Z1OW4frBVPYWlkZVzeSRQ1TwvrkkUR/HuZwZT6SbBeW2zuMI7m+ySQhGs0tXmYS9hUOxPqKMPvdReaHDXPVc2ULOBDHdTuKXjFJXG8yl0VcMi4eAJUGZzmZtPtja4uor3GWbQDUwdE0l8EiDlSQDEc/9sD9YaEylWPHb5shL6avsDHklAUYAD++3229C/AReBLTMqDPhmyLg77obLirT5n/f9qRIUtmen2eQ4jpy+PsOqjf3oqMZ8wG7HNC4NqUP2vtYQZHmRW9VyQBO9MFGSmd+czoanP9YTVyMo5SjZHvNFIDScfzbKPdIafCq/NU4QcowqtjcWOIPjn+JeIl6RhX6QRFMnELs6LucZol3+YJWAZqFClc0zToAywIPDQUjsQ0+1fUKaEJYdh+XhY2pNqU2iBDYAjraTn1OOuEvBBzQP0vTGLixQnGD99W3Yupry2qpd55w/kFW2BC8CYeLi130fTEuHqV7OCEab7WIrcuSmNWqFsnDVRRLKiE1k4F0AxgtgpBAs1spNoLNkD7vp0SliH9iXRAIchi5TPy9yyG/RDtcNzQUQo/ThD1Muth+ZhNEfIQFrvmbqZnX3weVmJm6M/mYbdyEmLANShQKQ3VAAKvb9cbcsP1gtVipR1HWOcZmyenbcqDGzEfMGReSg7tp5lU6uO+ZHdvbjMyVNWcpQnk1cLziZM0DzabvYHWAR4z2EPvaASUa3wUCz1Xnvt5Ky/WZQzu476kodv4wdjMfs4yvbjTSS8BuFXiSCeOpwXQ0KiK5ssVfb7/OEHFTV8aB18X5+kr/5THvWlXwo69n/aUKjR8IFr8239x31Vg/jWygiWSSg3w6M9bdZ3h1nQoHpAzWoMr/0c5TF/zUiH3joH9bhaNI1YWhMQ652CJc1h4xzL2Bj8CfY01tackXsz+d4nB+0iklgVDdSNumQwuCAYefmLCXzsUgfRt2sjFdWorirPmILSaflp9S8PoUCToJ2vuPvMOHWD5N1vIFkUJMJ+Ok7Dso1vWw9GrOdl9e5oibaNobzALjFe2id5eF8xMmtdL4JWT0nVoEOxDWn3oiEehYEdARUIe8X27xYczYdTs9lGMxTGSbxpAdmkuNgPeSI4nY/vNp2qnARX/etp85RyQ4Dd2oWG6g7Oa7/ERxuDeoMqtA04I4P2Ck3S41NL10puG00bsWTWb92BStcmf7+REDDa/YuAIWbSe4s4r1vMTfmuwx9pxXXly9Qf5BFCv/I/aNKUgtpk+A9rMTP1GnGh57eJa3qsQ+NlfGGihyegc/iJ8grMbXL6IO4QHHEmKk/Ps4ZVXkv47Ut2uXdVAy6t+AtIdoPLm/QQOiyalPVjmaalXvlIRUneeeVnYSJCq0W86vM7J9mh37gKeZRbX7H8Wyrwq4wEr1wyBSNauxsFMwCpVLg+XEq0fHATKN3/Y6/wjcQZXdLCyBBTeQJPqtelHuxQ67f4F+TAdT1/JjHILVGHTEGcTWlVCNpAbPwrMHs0bOW1ZWuzkrQ2TjcEBBxN1o4cuvHU2J2QIEy6eEDucnaIhwJslK+y8+qLV11OUcFWHdGcGiF/OZw8uPahT4g851RfvcrlU3Wk6syABwIYHcaOfCYIWnThDxNBwdlsUVvfXy6MtdejVBMBnhKQEiZt2uqZgibaPnwrHmNuVRMiOaBtcnaXhQIqCra9USo1/hswMi/4KlzmDBdFhBUeem5YSsImbnzmZG4pf7E4grcJaWBOwydcNidT3nFk3lsxMPm7k81cR5KzySliMB8xNEv2XDZcDjxvhQMoEpbbXPZ6jM/7bsG+bLrYt/NvMbNcuTdgFk6QKKja+U2S1DwzwANskIvtaEa13c88R9mzAINJ8H0m9dBDKOFU6p7Jy+/g+dAeh/Cg2A0UjOmb8T2pC9nP6r7WmgJ4FcrlhT90uTaNRJqbsZgIvfCu7eHLvBEEbT3gDnjk++ZhNt9wecHD5GhxGuEil5x2wbQckwdIpZX1UzfcxG6oHTcwMbw2OiUebYc7+rDGPA2xhwxH1tZpAbo7n04PbAHBGzJTXtLJeSQAr4YPf5XDyoSPmwIioWg3apenUXYeutbNuyiCdffTlcq/iYtpW1W8Dd5Z9vVw/hIx+JmK7iMKd653D1wFXtu7FfzCd+KWw4fmG2ghZ1eLm3E+tYK7PNnDnKMYi56RxUQ9MC+gR8Qzs175KWdgPTRDVHBpbQ0YlaIIGFQLFd08zm9fHRTWxHzi1VcC6SPOgFILSZdJnXo3VNYzA/Vy4MIUZIyaxx/9VTtcFsTsBLRAFa3cFJZ0HA9KY9hhMCTELR2juH4QkDB8dEB99/sGSwNXeiwff+S9att6dfR+1YGDe8WoPAnL1b2EIu2aNF3sQ/LCbc5gxlWBvuk4Uevm2J3Zi8+6CUczv/Hy4W3a2xjRw1Rfhq4Kh93lHPQnkX5UHrT1j5oFFdlDSvNVFQakw7giI+emimhjgWdZ38528jjaSkUE/v6l70BoOOhtThDfQTxBRNxoj4KOmGZ1+OyOTmiofmMH2ktZHGJEaOU11yTtw6UTkCEvvV3YbLQ9naMMIID6HobPNm0rzvsXayZ/T8cjTRCXIed5M/DG2VJ8RkP/yzNsj+URy9TrijNUq1AjZ6Wmwao0UzBMPWRGFJmjyQgpguWa6FhRjiy+5vY/WV9bFnx1vhrBoE1rfMkmwl4U/ekplTZS+yLJGKFOvk/eTXM4UP8X8+tw4JuVLI9PArkNkzjoJT33y5kfUdj8+UHoEsPXwaT3TzbSbnkBTjoCa6MwtfWjCgm3F7bEJnT2dULiacOvoiTiLmZ6lGYmoEcGTV1BztxfY/jzhp0iN/cv4CeUnt+kHCkltFTwO1p3lS4O05H+07qkCYyoWzQyYZmLqwFzY6ne9KqRnCgz9gFtrI4iCgfvsg1wwkmh++VUeTooEGdkwTAQLkl1ct7kFFDkRTGC/9PDmn1a7qp86Jy4IUcqiHtFjp2YwjCrxS4WkWTq3WfZjyMXIMvODUr4szD4SN4JfbSgqpN85hvjPdUiUwDrLxCiO0vUwtx9/vNNlQP54MWT+wOAkDT7VrLZ2VCo6taitK8FCIy9vt1ePc2ucOrVAu4aGhFbElrtxLBj3V+a9DCjgrMpWfaou3YxyLYNUWj0GQBt499hMqlsQ7QUdNyGAo9M089zGeYged2JUm5nYw5PRTVGhhaG/ra+peb8kA5LfUPyMyKQGA8e8EpnczNLDNeKE/Cd9c8BbrD1FhT6j8fd9byTXNXTUiMQDcwu0udAbpUIXUg5mgaPoxV04ic8tYFwqfC09WMKspKujqkdTAlFvNe47IKBrd4sXTwgAvg+sD4qOdxQtcHPT3dVxfK5VfxZmD/JFebtIATTFjU/NssIR/iGfvUQdt6wV1IRNP46gZSWA64zKPxoo57jNZnjQ8N/FzGYaNjfhNHnjAHxs+AJFxiSpoKjiv6fGqxrkAjsU/3G79Ds4S0bH+ngYrSS7nv2/a220Y+l42SP+BjKz+Q3p1kHFyQcqBJIl148p0PDny6oyUcW+t0Xc9Mp2l4SZ4N1X6Jw4KDLsBVdOSMZKGM4NSrEQ/gjGW4xCd2UnHCKSVbscZqtAlbE3TKnrjHFNfftJvrZzpZb4nC8ZFq6Gtyj9q8VHLwF3RxWMm6gobWVw5sGqy2GVTNviVlCPp+RJiz85fYF3Wp4V7TtjkEN7WTP3E+aILFRSVvqsIvRwo8b92uy18lhR8efULXDrskOImrYBkh2l1en9cnZ/bHhNWGAhAYK4CGEVaaeGcYh0C5Qj1I4huAaOpjNFxyFoT8894bIYYVbVzRl+p9t8GeMnCV3M5wZ8+08Asu/XyBSUvZzSY/l6Wi5wTLYsZs3jVREZD/LYlySa3+WgygIzr0bql8BOqjqawcWC9QuDYN6YyEZZ2or8IF2ow39f1lTfL/m9q5glHzy3gXTgAxt7e/qJ0YIHePwDNwsABMgfEszrLSLJN0pf7UUa7x8QPpE66Zsfmrhf3V6n9U/632A31Jf/zRyeyIurcmITZbGft9OuCcqD4vSOr+LDm7Vc8nwY6GOIexEHtxX+7Ok6tvFg+8Bkonmfddjvi6z8xis3cXR+Xy1mWSehWO3Y3eEfDmO8mBTUaJk+zpLTznb8fbN1slRjohKdeYVBiiVIn74lxkzb10VKw4+eXY5uLEfmH7toohbiigGGgONFwitjtH2bcH3W3x5c8i1DlOaoJQocFmdqUnOgDtDlfgFX31d3cloLV8JQdetRE8eNpU0s/w5zfML9O8fnLKddqpDEPYo6CF1U32XHwRtiFaUtv4NL4iHSseqJWTRZscVrbUMOMaYpu1Tbw9uUqrcGjk6YvJGKGOjRqFXbhGuxsFM85nX1uTMzrw6dJ56XBIuRTkfuG9rnQxGmkPADAtjQ4petAfmZ0FE/PoLb+lCTpopLv+xN5PEVJALa7lMCKDQGT9sK51k4G6yYVCt4ALaweV38SDHK4zP+Z2YGhkkOsI+X6h/RXh8ZyefUewL60JCojosCEXOd2gEKDDCjSM1Jj375yRidIRBEH771/QAODHs7UxX41CcZOuEMCMPkI8vCXP2VW9hR9h/6oraZEwy8ivlXmpBmBR1CcTw8JwJZD78mKd27K2idxtEzxC/tRiUUwdi6mYqtZoaEy7YjIUmB+ki4mIZmRFiN1nzrR4OMAAAAA==',
      specs: { powertrain: 'Dual Electric Motor', power: '544 HP', range: '560 - 625 km', charging: '10-80% in 34m' },
      variants: ['i7 eDrive50', 'i7 xDrive60 M Sport', 'i7 M70 xDrive']
    },
    {
      id: 'e2',
      name: 'BMW iX xDrive50',
      tagline: 'Next-Gen Electric SAV Pioneer',
      description: 'Constructed around a Carbon Cage spaceframe, the BMW iX incorporates self-healing front grille panels, eco-friendly sustainable upholstery, and impressive dual-motor electric torque.',
      image: 'https://imgd.aeplcdn.com/1280x720/n/cw/ec/108499/ix-exterior-right-front-three-quarter-4.png?isig=0&q=80',
      specs: { powertrain: 'Dual Electric Motor', power: '523 HP', range: 'up to 630 km', charging: '10-80% in 35m' },
      variants: ['iX xDrive40', 'iX xDrive50 Sport']
    },
    {
      id: 'i7',
      name: 'BMW i7',
      tagline: 'Next-Gen Electric SAV Pioneer',
      description: 'Constructed around a Carbon Cage spaceframe, the BMW iX incorporates self-healing front grille panels, eco-friendly sustainable upholstery, and impressive dual-motor electric torque.',
      image: 'https://imgd.aeplcdn.com/370x208/n/cw/ec/137875/i7-exterior-right-front-three-quarter-7.jpeg?isig=0&q=80',
      specs: { powertrain: 'Dual Electric Motor', power: '523 HP', range: 'up to 630 km', charging: '10-80% in 35m' },
      variants: ['iX xDrive40', 'iX xDrive50 Sport']
    },
    {
      id: 'i4',
      name: 'BMW i4',
      tagline: 'Next-Gen Electric SAV Pioneer',
      description: 'Constructed around a Carbon Cage spaceframe, the BMW iX incorporates self-healing front grille panels, eco-friendly sustainable upholstery, and impressive dual-motor electric torque.',
      image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/i4/9693/1762776805472/front-left-side-47.jpg?impolicy=resize&imwidth=360',
      specs: { powertrain: 'Dual Electric Motor', power: '523 HP', range: 'up to 630 km', charging: '10-80% in 35m' },
      variants: ['iX xDrive40', 'iX xDrive50 Sport']
    },
    {
      id: 'i5',
      name: 'i5',
      tagline: 'Next-Gen Electric SAV Pioneer',
      description: 'Constructed around a Carbon Cage spaceframe, the BMW iX incorporates self-healing front grille panels, eco-friendly sustainable upholstery, and impressive dual-motor electric torque.',
      image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/i5/10181/1762777086587/front-left-side-47.jpg?impolicy=resize&imwidth=360',
      specs: { powertrain: 'Dual Electric Motor', power: '523 HP', range: 'up to 630 km', charging: '10-80% in 35m' },
      variants: ['iX xDrive40', 'iX xDrive50 Sport']
    },
  ],
  CNG: []
};

export default function ModelSelector() {
  const [selectedFuel, setSelectedFuel] = useState('Petrol');
  const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'CNG'];

  const currentCars = carData[selectedFuel];
  const [activeCarId, setActiveCarId] = useState(currentCars[0]?.id || null);

  const handleFuelChange = (fuel) => {
    setSelectedFuel(fuel);
    if (carData[fuel].length > 0) {
      setActiveCarId(carData[fuel][0].id);
    } else {
      setActiveCarId(null);
    }
  };

  const selectedCar = currentCars.find((car) => car.id === activeCarId) || currentCars[0];

  return (
    <section className="bmw-aesthetic-container">
      {/* Racing Video Background */}
      <div className="bg-video-wrapper">
        <video autoPlay loop muted playsInline className="bg-video-element">
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-sports-car-driving-on-a-road-at-night-41221-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="video-dark-vignette" />
        <div className="video-grid-pattern" />
      </div>

      {/* Main Container */}
      <div className="bmw-aesthetic-content">
        <div className="aesthetic-header">
          <span className="badge-glow">SHEER DRIVING PLEASURE</span>
          <h2 className="title-hero">THE BMW FLEET</h2>
          <div className="title-line" />
        </div>

        {/* Powertrain Navigation Tabs */}
        <div className="aesthetic-fuel-nav">
          {fuelTypes.map((fuel) => (
            <button
              key={fuel}
              onClick={() => handleFuelChange(fuel)}
              className={`fuel-tab-btn ${selectedFuel === fuel ? 'active' : ''}`}
            >
              <span className="btn-text">{fuel}</span>
              {selectedFuel === fuel && <span className="glow-indicator" />}
            </button>
          ))}
        </div>

        {/* Models List Buttons */}
        {currentCars.length > 0 && (
          <div className="model-tabs-bar">
            {currentCars.map((car) => (
              <button
                key={car.id}
                onClick={() => setActiveCarId(car.id)}
                className={`model-chip-btn ${selectedCar?.id === car.id ? 'active-chip' : ''}`}
              >
                {car.name}
              </button>
            ))}
          </div>
        )}

        {/* Side-by-Side Split Display Panel */}
        {currentCars.length > 0 && selectedCar ? (
          <div className="split-showcase-panel">
            
            {/* LEFT SIDE: Sized Image Showcase */}
            <div className="left-image-frame">
              <img src={selectedCar.image} alt={selectedCar.name} className="side-car-img" />
              <div className="image-vignette-overlay" />
              <span className="fuel-pill">{selectedFuel}</span>
            </div>

            {/* RIGHT SIDE: Text Paragraph, Specs & Variants */}
            <div className="right-details-frame">
              <span className="info-tagline">{selectedCar.tagline}</span>
              <h3 className="info-title">{selectedCar.name}</h3>

              {/* Overview Paragraph */}
              <p className="info-paragraph">{selectedCar.description}</p>

              {/* Key Specs */}
              <div className="specs-grid">
                {Object.entries(selectedCar.specs).map(([key, value]) => (
                  <div key={key} className="spec-card">
                    <span className="spec-key">{key.toUpperCase()}</span>
                    <span className="spec-val">{value}</span>
                  </div>
                ))}
              </div>

              {/* Variants List */}
              <div className="variants-section">
                <span className="variants-label">AVAILABLE TRIMS & VARIANTS</span>
                <div className="variants-pills-row">
                  {selectedCar.variants.map((variant, idx) => (
                    <span key={idx} className="glow-variant-pill">
                      <span className="blue-dot" />
                      {variant}
                    </span>
                  ))}
                </div>
              </div>

              <button className="btn-action-glow">
                <span>BUILD & CONFIGURE</span>
              </button>
            </div>
          </div>
        ) : (
          /* CNG Empty State */
          <div className="glass-empty-card">
            <h3>No Factory CNG Lineup</h3>
            <p>BMW engineering focuses on high-performance TwinPower combustion and 100% electric powertrains.</p>
            <button onClick={() => handleFuelChange('Electric')} className="btn-action-glow">
              <span>EXPLORE BMW i ELECTRIC</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}