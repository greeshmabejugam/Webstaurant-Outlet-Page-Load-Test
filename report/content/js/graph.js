/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 163.0, "minX": 0.0, "maxY": 690.0, "series": [{"data": [[0.0, 163.0], [0.1, 163.0], [0.2, 163.0], [0.3, 163.0], [0.4, 163.0], [0.5, 163.0], [0.6, 163.0], [0.7, 163.0], [0.8, 163.0], [0.9, 163.0], [1.0, 163.0], [1.1, 163.0], [1.2, 163.0], [1.3, 163.0], [1.4, 185.0], [1.5, 185.0], [1.6, 185.0], [1.7, 185.0], [1.8, 185.0], [1.9, 185.0], [2.0, 185.0], [2.1, 185.0], [2.2, 185.0], [2.3, 185.0], [2.4, 185.0], [2.5, 185.0], [2.6, 185.0], [2.7, 185.0], [2.8, 199.0], [2.9, 199.0], [3.0, 199.0], [3.1, 199.0], [3.2, 199.0], [3.3, 199.0], [3.4, 199.0], [3.5, 199.0], [3.6, 199.0], [3.7, 199.0], [3.8, 199.0], [3.9, 199.0], [4.0, 199.0], [4.1, 199.0], [4.2, 206.0], [4.3, 206.0], [4.4, 206.0], [4.5, 206.0], [4.6, 206.0], [4.7, 206.0], [4.8, 206.0], [4.9, 206.0], [5.0, 206.0], [5.1, 206.0], [5.2, 206.0], [5.3, 206.0], [5.4, 206.0], [5.5, 206.0], [5.6, 208.0], [5.7, 208.0], [5.8, 208.0], [5.9, 208.0], [6.0, 208.0], [6.1, 208.0], [6.2, 208.0], [6.3, 208.0], [6.4, 208.0], [6.5, 208.0], [6.6, 208.0], [6.7, 208.0], [6.8, 208.0], [6.9, 208.0], [7.0, 208.0], [7.1, 208.0], [7.2, 208.0], [7.3, 208.0], [7.4, 208.0], [7.5, 208.0], [7.6, 208.0], [7.7, 208.0], [7.8, 208.0], [7.9, 208.0], [8.0, 208.0], [8.1, 208.0], [8.2, 208.0], [8.3, 208.0], [8.4, 211.0], [8.5, 211.0], [8.6, 211.0], [8.7, 211.0], [8.8, 211.0], [8.9, 211.0], [9.0, 211.0], [9.1, 211.0], [9.2, 211.0], [9.3, 211.0], [9.4, 211.0], [9.5, 211.0], [9.6, 211.0], [9.7, 211.0], [9.8, 213.0], [9.9, 213.0], [10.0, 213.0], [10.1, 213.0], [10.2, 213.0], [10.3, 213.0], [10.4, 213.0], [10.5, 213.0], [10.6, 213.0], [10.7, 213.0], [10.8, 213.0], [10.9, 213.0], [11.0, 213.0], [11.1, 213.0], [11.2, 216.0], [11.3, 216.0], [11.4, 216.0], [11.5, 216.0], [11.6, 216.0], [11.7, 216.0], [11.8, 216.0], [11.9, 216.0], [12.0, 216.0], [12.1, 216.0], [12.2, 216.0], [12.3, 216.0], [12.4, 216.0], [12.5, 218.0], [12.6, 218.0], [12.7, 218.0], [12.8, 218.0], [12.9, 218.0], [13.0, 218.0], [13.1, 218.0], [13.2, 218.0], [13.3, 218.0], [13.4, 218.0], [13.5, 218.0], [13.6, 218.0], [13.7, 218.0], [13.8, 218.0], [13.9, 229.0], [14.0, 229.0], [14.1, 229.0], [14.2, 229.0], [14.3, 229.0], [14.4, 229.0], [14.5, 229.0], [14.6, 229.0], [14.7, 229.0], [14.8, 229.0], [14.9, 229.0], [15.0, 229.0], [15.1, 229.0], [15.2, 229.0], [15.3, 240.0], [15.4, 240.0], [15.5, 240.0], [15.6, 240.0], [15.7, 240.0], [15.8, 240.0], [15.9, 240.0], [16.0, 240.0], [16.1, 240.0], [16.2, 240.0], [16.3, 240.0], [16.4, 240.0], [16.5, 240.0], [16.6, 240.0], [16.7, 247.0], [16.8, 247.0], [16.9, 247.0], [17.0, 247.0], [17.1, 247.0], [17.2, 247.0], [17.3, 247.0], [17.4, 247.0], [17.5, 247.0], [17.6, 247.0], [17.7, 247.0], [17.8, 247.0], [17.9, 247.0], [18.0, 247.0], [18.1, 249.0], [18.2, 249.0], [18.3, 249.0], [18.4, 249.0], [18.5, 249.0], [18.6, 249.0], [18.7, 249.0], [18.8, 249.0], [18.9, 249.0], [19.0, 249.0], [19.1, 249.0], [19.2, 249.0], [19.3, 249.0], [19.4, 249.0], [19.5, 255.0], [19.6, 255.0], [19.7, 255.0], [19.8, 255.0], [19.9, 255.0], [20.0, 255.0], [20.1, 255.0], [20.2, 255.0], [20.3, 255.0], [20.4, 255.0], [20.5, 255.0], [20.6, 255.0], [20.7, 255.0], [20.8, 255.0], [20.9, 260.0], [21.0, 260.0], [21.1, 260.0], [21.2, 260.0], [21.3, 260.0], [21.4, 260.0], [21.5, 260.0], [21.6, 260.0], [21.7, 260.0], [21.8, 260.0], [21.9, 260.0], [22.0, 260.0], [22.1, 260.0], [22.2, 260.0], [22.3, 261.0], [22.4, 261.0], [22.5, 261.0], [22.6, 261.0], [22.7, 261.0], [22.8, 261.0], [22.9, 261.0], [23.0, 261.0], [23.1, 261.0], [23.2, 261.0], [23.3, 261.0], [23.4, 261.0], [23.5, 261.0], [23.6, 261.0], [23.7, 264.0], [23.8, 264.0], [23.9, 264.0], [24.0, 264.0], [24.1, 264.0], [24.2, 264.0], [24.3, 264.0], [24.4, 264.0], [24.5, 264.0], [24.6, 264.0], [24.7, 264.0], [24.8, 264.0], [24.9, 264.0], [25.0, 264.0], [25.1, 266.0], [25.2, 266.0], [25.3, 266.0], [25.4, 266.0], [25.5, 266.0], [25.6, 266.0], [25.7, 266.0], [25.8, 266.0], [25.9, 266.0], [26.0, 266.0], [26.1, 266.0], [26.2, 266.0], [26.3, 266.0], [26.4, 269.0], [26.5, 269.0], [26.6, 269.0], [26.7, 269.0], [26.8, 269.0], [26.9, 269.0], [27.0, 269.0], [27.1, 269.0], [27.2, 269.0], [27.3, 269.0], [27.4, 269.0], [27.5, 269.0], [27.6, 269.0], [27.7, 269.0], [27.8, 269.0], [27.9, 269.0], [28.0, 269.0], [28.1, 269.0], [28.2, 269.0], [28.3, 269.0], [28.4, 269.0], [28.5, 269.0], [28.6, 269.0], [28.7, 269.0], [28.8, 269.0], [28.9, 269.0], [29.0, 269.0], [29.1, 269.0], [29.2, 274.0], [29.3, 274.0], [29.4, 274.0], [29.5, 274.0], [29.6, 274.0], [29.7, 274.0], [29.8, 274.0], [29.9, 274.0], [30.0, 274.0], [30.1, 274.0], [30.2, 274.0], [30.3, 274.0], [30.4, 274.0], [30.5, 274.0], [30.6, 275.0], [30.7, 275.0], [30.8, 275.0], [30.9, 275.0], [31.0, 275.0], [31.1, 275.0], [31.2, 275.0], [31.3, 275.0], [31.4, 275.0], [31.5, 275.0], [31.6, 275.0], [31.7, 275.0], [31.8, 275.0], [31.9, 275.0], [32.0, 278.0], [32.1, 278.0], [32.2, 278.0], [32.3, 278.0], [32.4, 278.0], [32.5, 278.0], [32.6, 278.0], [32.7, 278.0], [32.8, 278.0], [32.9, 278.0], [33.0, 278.0], [33.1, 278.0], [33.2, 278.0], [33.3, 278.0], [33.4, 278.0], [33.5, 278.0], [33.6, 278.0], [33.7, 278.0], [33.8, 278.0], [33.9, 278.0], [34.0, 278.0], [34.1, 278.0], [34.2, 278.0], [34.3, 278.0], [34.4, 278.0], [34.5, 278.0], [34.6, 278.0], [34.7, 278.0], [34.8, 280.0], [34.9, 280.0], [35.0, 280.0], [35.1, 280.0], [35.2, 280.0], [35.3, 280.0], [35.4, 280.0], [35.5, 280.0], [35.6, 280.0], [35.7, 280.0], [35.8, 280.0], [35.9, 280.0], [36.0, 280.0], [36.1, 280.0], [36.2, 283.0], [36.3, 283.0], [36.4, 283.0], [36.5, 283.0], [36.6, 283.0], [36.7, 283.0], [36.8, 283.0], [36.9, 283.0], [37.0, 283.0], [37.1, 283.0], [37.2, 283.0], [37.3, 283.0], [37.4, 283.0], [37.5, 286.0], [37.6, 286.0], [37.7, 286.0], [37.8, 286.0], [37.9, 286.0], [38.0, 286.0], [38.1, 286.0], [38.2, 286.0], [38.3, 286.0], [38.4, 286.0], [38.5, 286.0], [38.6, 286.0], [38.7, 286.0], [38.8, 286.0], [38.9, 288.0], [39.0, 288.0], [39.1, 288.0], [39.2, 288.0], [39.3, 288.0], [39.4, 288.0], [39.5, 288.0], [39.6, 288.0], [39.7, 288.0], [39.8, 288.0], [39.9, 288.0], [40.0, 288.0], [40.1, 288.0], [40.2, 288.0], [40.3, 293.0], [40.4, 293.0], [40.5, 293.0], [40.6, 293.0], [40.7, 293.0], [40.8, 293.0], [40.9, 293.0], [41.0, 293.0], [41.1, 293.0], [41.2, 293.0], [41.3, 293.0], [41.4, 293.0], [41.5, 293.0], [41.6, 293.0], [41.7, 293.0], [41.8, 293.0], [41.9, 293.0], [42.0, 293.0], [42.1, 293.0], [42.2, 293.0], [42.3, 293.0], [42.4, 293.0], [42.5, 293.0], [42.6, 293.0], [42.7, 293.0], [42.8, 293.0], [42.9, 293.0], [43.0, 293.0], [43.1, 295.0], [43.2, 295.0], [43.3, 295.0], [43.4, 295.0], [43.5, 295.0], [43.6, 295.0], [43.7, 295.0], [43.8, 295.0], [43.9, 295.0], [44.0, 295.0], [44.1, 295.0], [44.2, 295.0], [44.3, 295.0], [44.4, 295.0], [44.5, 302.0], [44.6, 302.0], [44.7, 302.0], [44.8, 302.0], [44.9, 302.0], [45.0, 302.0], [45.1, 302.0], [45.2, 302.0], [45.3, 302.0], [45.4, 302.0], [45.5, 302.0], [45.6, 302.0], [45.7, 302.0], [45.8, 302.0], [45.9, 304.0], [46.0, 304.0], [46.1, 304.0], [46.2, 304.0], [46.3, 304.0], [46.4, 304.0], [46.5, 304.0], [46.6, 304.0], [46.7, 304.0], [46.8, 304.0], [46.9, 304.0], [47.0, 304.0], [47.1, 304.0], [47.2, 304.0], [47.3, 304.0], [47.4, 304.0], [47.5, 304.0], [47.6, 304.0], [47.7, 304.0], [47.8, 304.0], [47.9, 304.0], [48.0, 304.0], [48.1, 304.0], [48.2, 304.0], [48.3, 304.0], [48.4, 304.0], [48.5, 304.0], [48.6, 304.0], [48.7, 307.0], [48.8, 307.0], [48.9, 307.0], [49.0, 307.0], [49.1, 307.0], [49.2, 307.0], [49.3, 307.0], [49.4, 307.0], [49.5, 307.0], [49.6, 307.0], [49.7, 307.0], [49.8, 307.0], [49.9, 307.0], [50.0, 309.0], [50.1, 309.0], [50.2, 309.0], [50.3, 309.0], [50.4, 309.0], [50.5, 309.0], [50.6, 309.0], [50.7, 309.0], [50.8, 309.0], [50.9, 309.0], [51.0, 309.0], [51.1, 309.0], [51.2, 309.0], [51.3, 309.0], [51.4, 309.0], [51.5, 309.0], [51.6, 309.0], [51.7, 309.0], [51.8, 309.0], [51.9, 309.0], [52.0, 309.0], [52.1, 309.0], [52.2, 309.0], [52.3, 309.0], [52.4, 309.0], [52.5, 309.0], [52.6, 309.0], [52.7, 309.0], [52.8, 318.0], [52.9, 318.0], [53.0, 318.0], [53.1, 318.0], [53.2, 318.0], [53.3, 318.0], [53.4, 318.0], [53.5, 318.0], [53.6, 318.0], [53.7, 318.0], [53.8, 318.0], [53.9, 318.0], [54.0, 318.0], [54.1, 318.0], [54.2, 321.0], [54.3, 321.0], [54.4, 321.0], [54.5, 321.0], [54.6, 321.0], [54.7, 321.0], [54.8, 321.0], [54.9, 321.0], [55.0, 321.0], [55.1, 321.0], [55.2, 321.0], [55.3, 321.0], [55.4, 321.0], [55.5, 321.0], [55.6, 325.0], [55.7, 325.0], [55.8, 325.0], [55.9, 325.0], [56.0, 325.0], [56.1, 325.0], [56.2, 325.0], [56.3, 325.0], [56.4, 325.0], [56.5, 325.0], [56.6, 325.0], [56.7, 325.0], [56.8, 325.0], [56.9, 325.0], [57.0, 329.0], [57.1, 329.0], [57.2, 329.0], [57.3, 329.0], [57.4, 329.0], [57.5, 329.0], [57.6, 329.0], [57.7, 329.0], [57.8, 329.0], [57.9, 329.0], [58.0, 329.0], [58.1, 329.0], [58.2, 329.0], [58.3, 329.0], [58.4, 329.0], [58.5, 329.0], [58.6, 329.0], [58.7, 329.0], [58.8, 329.0], [58.9, 329.0], [59.0, 329.0], [59.1, 329.0], [59.2, 329.0], [59.3, 329.0], [59.4, 329.0], [59.5, 329.0], [59.6, 329.0], [59.7, 329.0], [59.8, 338.0], [59.9, 338.0], [60.0, 338.0], [60.1, 338.0], [60.2, 338.0], [60.3, 338.0], [60.4, 338.0], [60.5, 338.0], [60.6, 338.0], [60.7, 338.0], [60.8, 338.0], [60.9, 338.0], [61.0, 338.0], [61.1, 338.0], [61.2, 340.0], [61.3, 340.0], [61.4, 340.0], [61.5, 340.0], [61.6, 340.0], [61.7, 340.0], [61.8, 340.0], [61.9, 340.0], [62.0, 340.0], [62.1, 340.0], [62.2, 340.0], [62.3, 340.0], [62.4, 340.0], [62.5, 345.0], [62.6, 345.0], [62.7, 345.0], [62.8, 345.0], [62.9, 345.0], [63.0, 345.0], [63.1, 345.0], [63.2, 345.0], [63.3, 345.0], [63.4, 345.0], [63.5, 345.0], [63.6, 345.0], [63.7, 345.0], [63.8, 345.0], [63.9, 347.0], [64.0, 347.0], [64.1, 347.0], [64.2, 347.0], [64.3, 347.0], [64.4, 347.0], [64.5, 347.0], [64.6, 347.0], [64.7, 347.0], [64.8, 347.0], [64.9, 347.0], [65.0, 347.0], [65.1, 347.0], [65.2, 347.0], [65.3, 347.0], [65.4, 347.0], [65.5, 347.0], [65.6, 347.0], [65.7, 347.0], [65.8, 347.0], [65.9, 347.0], [66.0, 347.0], [66.1, 347.0], [66.2, 347.0], [66.3, 347.0], [66.4, 347.0], [66.5, 347.0], [66.6, 347.0], [66.7, 351.0], [66.8, 351.0], [66.9, 351.0], [67.0, 351.0], [67.1, 351.0], [67.2, 351.0], [67.3, 351.0], [67.4, 351.0], [67.5, 351.0], [67.6, 351.0], [67.7, 351.0], [67.8, 351.0], [67.9, 351.0], [68.0, 351.0], [68.1, 354.0], [68.2, 354.0], [68.3, 354.0], [68.4, 354.0], [68.5, 354.0], [68.6, 354.0], [68.7, 354.0], [68.8, 354.0], [68.9, 354.0], [69.0, 354.0], [69.1, 354.0], [69.2, 354.0], [69.3, 354.0], [69.4, 354.0], [69.5, 363.0], [69.6, 363.0], [69.7, 363.0], [69.8, 363.0], [69.9, 363.0], [70.0, 363.0], [70.1, 363.0], [70.2, 363.0], [70.3, 363.0], [70.4, 363.0], [70.5, 363.0], [70.6, 363.0], [70.7, 363.0], [70.8, 363.0], [70.9, 373.0], [71.0, 373.0], [71.1, 373.0], [71.2, 373.0], [71.3, 373.0], [71.4, 373.0], [71.5, 373.0], [71.6, 373.0], [71.7, 373.0], [71.8, 373.0], [71.9, 373.0], [72.0, 373.0], [72.1, 373.0], [72.2, 373.0], [72.3, 375.0], [72.4, 375.0], [72.5, 375.0], [72.6, 375.0], [72.7, 375.0], [72.8, 375.0], [72.9, 375.0], [73.0, 375.0], [73.1, 375.0], [73.2, 375.0], [73.3, 375.0], [73.4, 375.0], [73.5, 375.0], [73.6, 375.0], [73.7, 389.0], [73.8, 389.0], [73.9, 389.0], [74.0, 389.0], [74.1, 389.0], [74.2, 389.0], [74.3, 389.0], [74.4, 389.0], [74.5, 389.0], [74.6, 389.0], [74.7, 389.0], [74.8, 389.0], [74.9, 389.0], [75.0, 391.0], [75.1, 391.0], [75.2, 391.0], [75.3, 391.0], [75.4, 391.0], [75.5, 391.0], [75.6, 391.0], [75.7, 391.0], [75.8, 391.0], [75.9, 391.0], [76.0, 391.0], [76.1, 391.0], [76.2, 391.0], [76.3, 391.0], [76.4, 427.0], [76.5, 427.0], [76.6, 427.0], [76.7, 427.0], [76.8, 427.0], [76.9, 427.0], [77.0, 427.0], [77.1, 427.0], [77.2, 427.0], [77.3, 427.0], [77.4, 427.0], [77.5, 427.0], [77.6, 427.0], [77.7, 427.0], [77.8, 456.0], [77.9, 456.0], [78.0, 456.0], [78.1, 456.0], [78.2, 456.0], [78.3, 456.0], [78.4, 456.0], [78.5, 456.0], [78.6, 456.0], [78.7, 456.0], [78.8, 456.0], [78.9, 456.0], [79.0, 456.0], [79.1, 456.0], [79.2, 458.0], [79.3, 458.0], [79.4, 458.0], [79.5, 458.0], [79.6, 458.0], [79.7, 458.0], [79.8, 458.0], [79.9, 458.0], [80.0, 458.0], [80.1, 458.0], [80.2, 458.0], [80.3, 458.0], [80.4, 458.0], [80.5, 458.0], [80.6, 465.0], [80.7, 465.0], [80.8, 465.0], [80.9, 465.0], [81.0, 465.0], [81.1, 465.0], [81.2, 465.0], [81.3, 465.0], [81.4, 465.0], [81.5, 465.0], [81.6, 465.0], [81.7, 465.0], [81.8, 465.0], [81.9, 465.0], [82.0, 478.0], [82.1, 478.0], [82.2, 478.0], [82.3, 478.0], [82.4, 478.0], [82.5, 478.0], [82.6, 478.0], [82.7, 478.0], [82.8, 478.0], [82.9, 478.0], [83.0, 478.0], [83.1, 478.0], [83.2, 478.0], [83.3, 478.0], [83.4, 494.0], [83.5, 494.0], [83.6, 494.0], [83.7, 494.0], [83.8, 494.0], [83.9, 494.0], [84.0, 494.0], [84.1, 494.0], [84.2, 494.0], [84.3, 494.0], [84.4, 494.0], [84.5, 494.0], [84.6, 494.0], [84.7, 494.0], [84.8, 506.0], [84.9, 506.0], [85.0, 506.0], [85.1, 506.0], [85.2, 506.0], [85.3, 506.0], [85.4, 506.0], [85.5, 506.0], [85.6, 506.0], [85.7, 506.0], [85.8, 506.0], [85.9, 506.0], [86.0, 506.0], [86.1, 506.0], [86.2, 523.0], [86.3, 523.0], [86.4, 523.0], [86.5, 523.0], [86.6, 523.0], [86.7, 523.0], [86.8, 523.0], [86.9, 523.0], [87.0, 523.0], [87.1, 523.0], [87.2, 523.0], [87.3, 523.0], [87.4, 523.0], [87.5, 537.0], [87.6, 537.0], [87.7, 537.0], [87.8, 537.0], [87.9, 537.0], [88.0, 537.0], [88.1, 537.0], [88.2, 537.0], [88.3, 537.0], [88.4, 537.0], [88.5, 537.0], [88.6, 537.0], [88.7, 537.0], [88.8, 537.0], [88.9, 564.0], [89.0, 564.0], [89.1, 564.0], [89.2, 564.0], [89.3, 564.0], [89.4, 564.0], [89.5, 564.0], [89.6, 564.0], [89.7, 564.0], [89.8, 564.0], [89.9, 564.0], [90.0, 564.0], [90.1, 564.0], [90.2, 564.0], [90.3, 574.0], [90.4, 574.0], [90.5, 574.0], [90.6, 574.0], [90.7, 574.0], [90.8, 574.0], [90.9, 574.0], [91.0, 574.0], [91.1, 574.0], [91.2, 574.0], [91.3, 574.0], [91.4, 574.0], [91.5, 574.0], [91.6, 574.0], [91.7, 596.0], [91.8, 596.0], [91.9, 596.0], [92.0, 596.0], [92.1, 596.0], [92.2, 596.0], [92.3, 596.0], [92.4, 596.0], [92.5, 596.0], [92.6, 596.0], [92.7, 596.0], [92.8, 596.0], [92.9, 596.0], [93.0, 596.0], [93.1, 619.0], [93.2, 619.0], [93.3, 619.0], [93.4, 619.0], [93.5, 619.0], [93.6, 619.0], [93.7, 619.0], [93.8, 619.0], [93.9, 619.0], [94.0, 619.0], [94.1, 619.0], [94.2, 619.0], [94.3, 619.0], [94.4, 619.0], [94.5, 638.0], [94.6, 638.0], [94.7, 638.0], [94.8, 638.0], [94.9, 638.0], [95.0, 638.0], [95.1, 638.0], [95.2, 638.0], [95.3, 638.0], [95.4, 638.0], [95.5, 638.0], [95.6, 638.0], [95.7, 638.0], [95.8, 638.0], [95.9, 669.0], [96.0, 669.0], [96.1, 669.0], [96.2, 669.0], [96.3, 669.0], [96.4, 669.0], [96.5, 669.0], [96.6, 669.0], [96.7, 669.0], [96.8, 669.0], [96.9, 669.0], [97.0, 669.0], [97.1, 669.0], [97.2, 669.0], [97.3, 672.0], [97.4, 672.0], [97.5, 672.0], [97.6, 672.0], [97.7, 672.0], [97.8, 672.0], [97.9, 672.0], [98.0, 672.0], [98.1, 672.0], [98.2, 672.0], [98.3, 672.0], [98.4, 672.0], [98.5, 672.0], [98.6, 672.0], [98.7, 690.0], [98.8, 690.0], [98.9, 690.0], [99.0, 690.0], [99.1, 690.0], [99.2, 690.0], [99.3, 690.0], [99.4, 690.0], [99.5, 690.0], [99.6, 690.0], [99.7, 690.0], [99.8, 690.0], [99.9, 690.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 3.0, "minX": 100.0, "maxY": 29.0, "series": [{"data": [[300.0, 23.0], [600.0, 5.0], [200.0, 29.0], [400.0, 6.0], [100.0, 3.0], [500.0, 6.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 600.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 11.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 61.0, "series": [{"data": [[0.0, 61.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 11.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 1.0, "minX": 1.77458814E12, "maxY": 1.0, "series": [{"data": [[1.7745885E12, 1.0], [1.7745888E12, 1.0], [1.77458886E12, 1.0], [1.7745882E12, 1.0], [1.77458826E12, 1.0], [1.77458856E12, 1.0], [1.77458862E12, 1.0], [1.77458892E12, 1.0], [1.77458898E12, 1.0], [1.77458832E12, 1.0], [1.77458838E12, 1.0], [1.77458868E12, 1.0], [1.77458874E12, 1.0], [1.77458904E12, 1.0], [1.77458814E12, 1.0], [1.77458844E12, 1.0]], "isOverall": false, "label": "Outlet Load test", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77458904E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -14400000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 348.54166666666674, "minX": 1.0, "maxY": 348.54166666666674, "series": [{"data": [[1.0, 348.54166666666674]], "isOverall": false, "label": "HTTP Request", "isController": false}, {"data": [[1.0, 348.54166666666674]], "isOverall": false, "label": "HTTP Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 1.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 5.166666666666667, "minX": 1.77458814E12, "maxY": 45716.566666666666, "series": [{"data": [[1.7745885E12, 28912.066666666666], [1.7745888E12, 37047.833333333336], [1.77458886E12, 30492.666666666668], [1.7745882E12, 45716.566666666666], [1.77458826E12, 39164.46666666667], [1.77458856E12, 28166.833333333332], [1.77458862E12, 31040.683333333334], [1.77458892E12, 31443.533333333333], [1.77458898E12, 30188.35], [1.77458832E12, 23264.066666666666], [1.77458838E12, 42926.71666666667], [1.77458868E12, 31000.033333333333], [1.77458874E12, 24217.1], [1.77458904E12, 13628.483333333334], [1.77458814E12, 13593.0], [1.77458844E12, 36750.1]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7745885E12, 12.916666666666666], [1.7745888E12, 12.95], [1.77458886E12, 13.016666666666667], [1.7745882E12, 12.85], [1.77458826E12, 12.816666666666666], [1.77458856E12, 12.85], [1.77458862E12, 12.95], [1.77458892E12, 12.916666666666666], [1.77458898E12, 12.933333333333334], [1.77458832E12, 10.366666666666667], [1.77458838E12, 12.866666666666667], [1.77458868E12, 12.866666666666667], [1.77458874E12, 10.3], [1.77458904E12, 5.166666666666667], [1.77458814E12, 5.166666666666667], [1.77458844E12, 12.916666666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77458904E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -14400000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 225.4, "minX": 1.77458814E12, "maxY": 508.8, "series": [{"data": [[1.7745885E12, 245.4], [1.7745888E12, 283.2], [1.77458886E12, 344.6], [1.7745882E12, 331.2], [1.77458826E12, 508.8], [1.77458856E12, 390.8], [1.77458862E12, 391.8], [1.77458892E12, 466.8], [1.77458898E12, 225.4], [1.77458832E12, 331.75], [1.77458838E12, 326.2], [1.77458868E12, 319.4], [1.77458874E12, 323.0], [1.77458904E12, 299.5], [1.77458814E12, 409.5], [1.77458844E12, 378.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77458904E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -14400000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 205.2, "minX": 1.77458814E12, "maxY": 391.4, "series": [{"data": [[1.7745885E12, 211.4], [1.7745888E12, 260.2], [1.77458886E12, 290.6], [1.7745882E12, 291.8], [1.77458826E12, 391.4], [1.77458856E12, 332.4], [1.77458862E12, 330.6], [1.77458892E12, 348.2], [1.77458898E12, 205.2], [1.77458832E12, 282.25], [1.77458838E12, 285.4], [1.77458868E12, 268.4], [1.77458874E12, 249.75], [1.77458904E12, 256.5], [1.77458814E12, 362.5], [1.77458844E12, 274.2]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77458904E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -14400000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.77458814E12, "maxY": 135.5, "series": [{"data": [[1.7745885E12, 16.0], [1.7745888E12, 8.6], [1.77458886E12, 20.599999999999998], [1.7745882E12, 18.4], [1.77458826E12, 9.0], [1.77458856E12, 11.4], [1.77458862E12, 8.4], [1.77458892E12, 7.2], [1.77458898E12, 10.2], [1.77458832E12, 10.75], [1.77458838E12, 13.0], [1.77458868E12, 8.0], [1.77458874E12, 0.0], [1.77458904E12, 19.0], [1.77458814E12, 135.5], [1.77458844E12, 14.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77458904E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -14400000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 163.0, "minX": 1.77458814E12, "maxY": 690.0, "series": [{"data": [[1.7745885E12, 307.0], [1.7745888E12, 347.0], [1.77458886E12, 619.0], [1.7745882E12, 373.0], [1.77458826E12, 690.0], [1.77458856E12, 537.0], [1.77458862E12, 596.0], [1.77458892E12, 672.0], [1.77458898E12, 275.0], [1.77458832E12, 506.0], [1.77458838E12, 456.0], [1.77458868E12, 523.0], [1.77458874E12, 494.0], [1.77458904E12, 325.0], [1.77458814E12, 564.0], [1.77458844E12, 574.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7745885E12, 211.0], [1.7745888E12, 206.0], [1.77458886E12, 216.0], [1.7745882E12, 280.0], [1.77458826E12, 329.0], [1.77458856E12, 261.0], [1.77458862E12, 283.0], [1.77458892E12, 208.0], [1.77458898E12, 163.0], [1.77458832E12, 229.0], [1.77458838E12, 260.0], [1.77458868E12, 199.0], [1.77458874E12, 208.0], [1.77458904E12, 274.0], [1.77458814E12, 255.0], [1.77458844E12, 269.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7745885E12, 307.0], [1.7745888E12, 347.0], [1.77458886E12, 619.0], [1.7745882E12, 373.0], [1.77458826E12, 690.0], [1.77458856E12, 537.0], [1.77458862E12, 596.0], [1.77458892E12, 672.0], [1.77458898E12, 275.0], [1.77458832E12, 506.0], [1.77458838E12, 456.0], [1.77458868E12, 523.0], [1.77458874E12, 494.0], [1.77458904E12, 325.0], [1.77458814E12, 564.0], [1.77458844E12, 574.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7745885E12, 307.0], [1.7745888E12, 347.0], [1.77458886E12, 619.0], [1.7745882E12, 373.0], [1.77458826E12, 690.0], [1.77458856E12, 537.0], [1.77458862E12, 596.0], [1.77458892E12, 672.0], [1.77458898E12, 275.0], [1.77458832E12, 506.0], [1.77458838E12, 456.0], [1.77458868E12, 523.0], [1.77458874E12, 494.0], [1.77458904E12, 325.0], [1.77458814E12, 564.0], [1.77458844E12, 574.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7745885E12, 218.0], [1.7745888E12, 278.0], [1.77458886E12, 293.0], [1.7745882E12, 345.0], [1.77458826E12, 465.0], [1.77458856E12, 351.0], [1.77458862E12, 309.0], [1.77458892E12, 427.0], [1.77458898E12, 240.0], [1.77458832E12, 296.0], [1.77458838E12, 304.0], [1.77458868E12, 286.0], [1.77458874E12, 295.0], [1.77458904E12, 299.5], [1.77458814E12, 409.5], [1.77458844E12, 354.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.7745885E12, 307.0], [1.7745888E12, 347.0], [1.77458886E12, 619.0], [1.7745882E12, 373.0], [1.77458826E12, 690.0], [1.77458856E12, 537.0], [1.77458862E12, 596.0], [1.77458892E12, 672.0], [1.77458898E12, 275.0], [1.77458832E12, 506.0], [1.77458838E12, 456.0], [1.77458868E12, 523.0], [1.77458874E12, 494.0], [1.77458904E12, 325.0], [1.77458814E12, 564.0], [1.77458844E12, 574.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77458904E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -14400000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 308.0, "minX": 1.0, "maxY": 308.0, "series": [{"data": [[1.0, 308.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 1.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 270.0, "minX": 1.0, "maxY": 270.0, "series": [{"data": [[1.0, 270.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 1.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 0.03333333333333333, "minX": 1.77458814E12, "maxY": 0.08333333333333333, "series": [{"data": [[1.7745885E12, 0.08333333333333333], [1.7745888E12, 0.08333333333333333], [1.77458886E12, 0.08333333333333333], [1.7745882E12, 0.08333333333333333], [1.77458826E12, 0.08333333333333333], [1.77458856E12, 0.08333333333333333], [1.77458862E12, 0.08333333333333333], [1.77458892E12, 0.08333333333333333], [1.77458898E12, 0.08333333333333333], [1.77458832E12, 0.06666666666666667], [1.77458838E12, 0.08333333333333333], [1.77458868E12, 0.08333333333333333], [1.77458874E12, 0.06666666666666667], [1.77458904E12, 0.03333333333333333], [1.77458814E12, 0.03333333333333333], [1.77458844E12, 0.08333333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77458904E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -14400000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.03333333333333333, "minX": 1.77458814E12, "maxY": 0.08333333333333333, "series": [{"data": [[1.7745885E12, 0.08333333333333333], [1.7745888E12, 0.08333333333333333], [1.77458886E12, 0.08333333333333333], [1.7745882E12, 0.08333333333333333], [1.77458826E12, 0.08333333333333333], [1.77458856E12, 0.08333333333333333], [1.77458862E12, 0.08333333333333333], [1.77458892E12, 0.08333333333333333], [1.77458898E12, 0.08333333333333333], [1.77458832E12, 0.06666666666666667], [1.77458838E12, 0.08333333333333333], [1.77458868E12, 0.08333333333333333], [1.77458874E12, 0.06666666666666667], [1.77458904E12, 0.03333333333333333], [1.77458814E12, 0.03333333333333333], [1.77458844E12, 0.08333333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77458904E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -14400000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.03333333333333333, "minX": 1.77458814E12, "maxY": 0.08333333333333333, "series": [{"data": [[1.7745885E12, 0.08333333333333333], [1.7745888E12, 0.08333333333333333], [1.77458886E12, 0.08333333333333333], [1.7745882E12, 0.08333333333333333], [1.77458826E12, 0.08333333333333333], [1.77458856E12, 0.08333333333333333], [1.77458862E12, 0.08333333333333333], [1.77458892E12, 0.08333333333333333], [1.77458898E12, 0.08333333333333333], [1.77458832E12, 0.06666666666666667], [1.77458838E12, 0.08333333333333333], [1.77458868E12, 0.08333333333333333], [1.77458874E12, 0.06666666666666667], [1.77458904E12, 0.03333333333333333], [1.77458814E12, 0.03333333333333333], [1.77458844E12, 0.08333333333333333]], "isOverall": false, "label": "HTTP Request-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77458904E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -14400000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.03333333333333333, "minX": 1.77458814E12, "maxY": 0.08333333333333333, "series": [{"data": [[1.7745885E12, 0.08333333333333333], [1.7745888E12, 0.08333333333333333], [1.77458886E12, 0.08333333333333333], [1.7745882E12, 0.08333333333333333], [1.77458826E12, 0.08333333333333333], [1.77458856E12, 0.08333333333333333], [1.77458862E12, 0.08333333333333333], [1.77458892E12, 0.08333333333333333], [1.77458898E12, 0.08333333333333333], [1.77458832E12, 0.06666666666666667], [1.77458838E12, 0.08333333333333333], [1.77458868E12, 0.08333333333333333], [1.77458874E12, 0.06666666666666667], [1.77458904E12, 0.03333333333333333], [1.77458814E12, 0.03333333333333333], [1.77458844E12, 0.08333333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77458904E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -14400000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

