  /* ══════════ v11: المصحف الورقي ══════════ */
  (function(){
    const PAGES = {"f": [[1, 1], [2, 1], [2, 6], [2, 17], [2, 25], [2, 30], [2, 38], [2, 49], [2, 58], [2, 62], [2, 70], [2, 77], [2, 84], [2, 89], [2, 94], [2, 102], [2, 106], [2, 113], [2, 120], [2, 127], [2, 135], [2, 142], [2, 146], [2, 154], [2, 164], [2, 170], [2, 177], [2, 182], [2, 187], [2, 191], [2, 197], [2, 203], [2, 211], [2, 216], [2, 220], [2, 225], [2, 231], [2, 234], [2, 238], [2, 246], [2, 249], [2, 253], [2, 257], [2, 260], [2, 265], [2, 270], [2, 275], [2, 282], [2, 283], [3, 1], [3, 10], [3, 16], [3, 23], [3, 30], [3, 38], [3, 46], [3, 53], [3, 62], [3, 71], [3, 78], [3, 84], [3, 92], [3, 101], [3, 109], [3, 116], [3, 122], [3, 133], [3, 141], [3, 149], [3, 154], [3, 158], [3, 166], [3, 174], [3, 181], [3, 187], [3, 195], [4, 1], [4, 7], [4, 12], [4, 15], [4, 20], [4, 24], [4, 27], [4, 34], [4, 38], [4, 45], [4, 52], [4, 60], [4, 66], [4, 75], [4, 80], [4, 87], [4, 92], [4, 95], [4, 102], [4, 106], [4, 114], [4, 122], [4, 128], [4, 135], [4, 141], [4, 148], [4, 155], [4, 163], [4, 171], [4, 176], [5, 3], [5, 6], [5, 10], [5, 14], [5, 18], [5, 24], [5, 32], [5, 37], [5, 42], [5, 46], [5, 51], [5, 58], [5, 65], [5, 71], [5, 77], [5, 83], [5, 90], [5, 96], [5, 104], [5, 109], [5, 114], [6, 1], [6, 9], [6, 19], [6, 28], [6, 36], [6, 45], [6, 53], [6, 60], [6, 69], [6, 74], [6, 82], [6, 91], [6, 95], [6, 102], [6, 111], [6, 119], [6, 125], [6, 132], [6, 138], [6, 143], [6, 147], [6, 152], [6, 158], [7, 1], [7, 12], [7, 23], [7, 31], [7, 38], [7, 44], [7, 52], [7, 58], [7, 68], [7, 74], [7, 82], [7, 88], [7, 96], [7, 105], [7, 121], [7, 131], [7, 138], [7, 144], [7, 150], [7, 156], [7, 160], [7, 164], [7, 171], [7, 179], [7, 188], [7, 196], [8, 1], [8, 9], [8, 17], [8, 26], [8, 34], [8, 41], [8, 46], [8, 53], [8, 62], [8, 70], [9, 1], [9, 7], [9, 14], [9, 21], [9, 27], [9, 32], [9, 37], [9, 41], [9, 48], [9, 55], [9, 62], [9, 69], [9, 73], [9, 80], [9, 87], [9, 94], [9, 100], [9, 107], [9, 112], [9, 118], [9, 123], [10, 1], [10, 7], [10, 15], [10, 21], [10, 26], [10, 34], [10, 43], [10, 54], [10, 62], [10, 71], [10, 79], [10, 89], [10, 98], [10, 107], [11, 6], [11, 13], [11, 20], [11, 29], [11, 38], [11, 46], [11, 54], [11, 63], [11, 72], [11, 82], [11, 89], [11, 98], [11, 109], [11, 118], [12, 5], [12, 15], [12, 23], [12, 31], [12, 38], [12, 44], [12, 53], [12, 64], [12, 70], [12, 79], [12, 87], [12, 96], [12, 104], [13, 1], [13, 6], [13, 14], [13, 19], [13, 29], [13, 35], [13, 43], [14, 6], [14, 11], [14, 19], [14, 25], [14, 34], [14, 43], [15, 1], [15, 16], [15, 32], [15, 52], [15, 71], [15, 91], [16, 7], [16, 15], [16, 27], [16, 35], [16, 43], [16, 55], [16, 65], [16, 73], [16, 80], [16, 88], [16, 94], [16, 103], [16, 111], [16, 119], [17, 1], [17, 8], [17, 18], [17, 28], [17, 39], [17, 50], [17, 59], [17, 67], [17, 76], [17, 87], [17, 97], [17, 105], [18, 5], [18, 16], [18, 21], [18, 28], [18, 35], [18, 46], [18, 54], [18, 62], [18, 75], [18, 84], [18, 98], [19, 1], [19, 12], [19, 26], [19, 39], [19, 52], [19, 65], [19, 77], [19, 96], [20, 13], [20, 38], [20, 52], [20, 65], [20, 77], [20, 88], [20, 99], [20, 114], [20, 126], [21, 1], [21, 11], [21, 25], [21, 36], [21, 45], [21, 58], [21, 73], [21, 82], [21, 91], [21, 102], [22, 1], [22, 6], [22, 16], [22, 24], [22, 31], [22, 39], [22, 47], [22, 56], [22, 65], [22, 73], [23, 1], [23, 18], [23, 28], [23, 43], [23, 60], [23, 75], [23, 90], [23, 105], [24, 1], [24, 11], [24, 21], [24, 28], [24, 32], [24, 37], [24, 44], [24, 54], [24, 59], [24, 62], [25, 3], [25, 12], [25, 21], [25, 33], [25, 44], [25, 56], [25, 68], [26, 1], [26, 20], [26, 40], [26, 61], [26, 84], [26, 112], [26, 137], [26, 160], [26, 184], [26, 207], [27, 1], [27, 14], [27, 23], [27, 36], [27, 45], [27, 56], [27, 64], [27, 77], [27, 89], [28, 6], [28, 14], [28, 22], [28, 29], [28, 36], [28, 44], [28, 51], [28, 60], [28, 71], [28, 78], [28, 85], [29, 7], [29, 15], [29, 24], [29, 31], [29, 39], [29, 46], [29, 53], [29, 64], [30, 6], [30, 16], [30, 25], [30, 33], [30, 42], [30, 51], [31, 1], [31, 12], [31, 20], [31, 29], [32, 1], [32, 12], [32, 21], [33, 1], [33, 7], [33, 16], [33, 23], [33, 31], [33, 36], [33, 44], [33, 51], [33, 55], [33, 63], [34, 1], [34, 8], [34, 15], [34, 23], [34, 32], [34, 40], [34, 49], [35, 4], [35, 12], [35, 19], [35, 31], [35, 39], [35, 45], [36, 13], [36, 28], [36, 41], [36, 55], [36, 71], [37, 1], [37, 25], [37, 52], [37, 77], [37, 103], [37, 127], [37, 154], [38, 1], [38, 17], [38, 27], [38, 43], [38, 62], [38, 84], [39, 6], [39, 11], [39, 22], [39, 32], [39, 41], [39, 48], [39, 57], [39, 68], [39, 75], [40, 8], [40, 17], [40, 26], [40, 34], [40, 41], [40, 50], [40, 59], [40, 67], [40, 78], [41, 1], [41, 12], [41, 21], [41, 30], [41, 39], [41, 47], [42, 1], [42, 11], [42, 16], [42, 23], [42, 32], [42, 45], [42, 52], [43, 11], [43, 23], [43, 34], [43, 48], [43, 61], [43, 74], [44, 1], [44, 19], [44, 40], [45, 1], [45, 14], [45, 23], [45, 33], [46, 6], [46, 15], [46, 21], [46, 29], [47, 1], [47, 12], [47, 20], [47, 30], [48, 1], [48, 10], [48, 16], [48, 24], [48, 29], [49, 5], [49, 12], [50, 1], [50, 16], [50, 36], [51, 7], [51, 31], [51, 52], [52, 15], [52, 32], [53, 1], [53, 27], [53, 45], [54, 7], [54, 28], [54, 50], [55, 17], [55, 41], [55, 68], [56, 17], [56, 51], [56, 77], [57, 4], [57, 12], [57, 19], [57, 25], [58, 1], [58, 7], [58, 12], [58, 22], [59, 4], [59, 10], [59, 17], [60, 1], [60, 6], [60, 12], [61, 6], [62, 1], [62, 9], [63, 5], [64, 1], [64, 10], [65, 1], [65, 6], [66, 1], [66, 8], [67, 1], [67, 13], [67, 27], [68, 16], [68, 43], [69, 9], [69, 35], [70, 11], [70, 40], [71, 11], [72, 1], [72, 14], [73, 1], [73, 20], [74, 18], [74, 48], [75, 20], [76, 6], [76, 26], [77, 20], [78, 1], [78, 31], [79, 16], [80, 1], [81, 1], [82, 1], [83, 7], [83, 35], [85, 1], [86, 1], [87, 16], [89, 1], [89, 24], [91, 1], [92, 15], [95, 1], [97, 1], [98, 8], [100, 10], [103, 1], [106, 1], [109, 1], [112, 1]], "l": [[1, 7], [2, 5], [2, 16], [2, 24], [2, 29], [2, 37], [2, 48], [2, 57], [2, 61], [2, 69], [2, 76], [2, 83], [2, 88], [2, 93], [2, 101], [2, 105], [2, 112], [2, 119], [2, 126], [2, 134], [2, 141], [2, 145], [2, 153], [2, 163], [2, 169], [2, 176], [2, 181], [2, 186], [2, 190], [2, 196], [2, 202], [2, 210], [2, 215], [2, 219], [2, 224], [2, 230], [2, 233], [2, 237], [2, 245], [2, 248], [2, 252], [2, 256], [2, 259], [2, 264], [2, 269], [2, 274], [2, 281], [2, 282], [2, 286], [3, 9], [3, 15], [3, 22], [3, 29], [3, 37], [3, 45], [3, 52], [3, 61], [3, 70], [3, 77], [3, 83], [3, 91], [3, 100], [3, 108], [3, 115], [3, 121], [3, 132], [3, 140], [3, 148], [3, 153], [3, 157], [3, 165], [3, 173], [3, 180], [3, 186], [3, 194], [3, 200], [4, 6], [4, 11], [4, 14], [4, 19], [4, 23], [4, 26], [4, 33], [4, 37], [4, 44], [4, 51], [4, 59], [4, 65], [4, 74], [4, 79], [4, 86], [4, 91], [4, 94], [4, 101], [4, 105], [4, 113], [4, 121], [4, 127], [4, 134], [4, 140], [4, 147], [4, 154], [4, 162], [4, 170], [4, 175], [5, 2], [5, 5], [5, 9], [5, 13], [5, 17], [5, 23], [5, 31], [5, 36], [5, 41], [5, 45], [5, 50], [5, 57], [5, 64], [5, 70], [5, 76], [5, 82], [5, 89], [5, 95], [5, 103], [5, 108], [5, 113], [5, 120], [6, 8], [6, 18], [6, 27], [6, 35], [6, 44], [6, 52], [6, 59], [6, 68], [6, 73], [6, 81], [6, 90], [6, 94], [6, 101], [6, 110], [6, 118], [6, 124], [6, 131], [6, 137], [6, 142], [6, 146], [6, 151], [6, 157], [6, 165], [7, 11], [7, 22], [7, 30], [7, 37], [7, 43], [7, 51], [7, 57], [7, 67], [7, 73], [7, 81], [7, 87], [7, 95], [7, 104], [7, 120], [7, 130], [7, 137], [7, 143], [7, 149], [7, 155], [7, 159], [7, 163], [7, 170], [7, 178], [7, 187], [7, 195], [7, 206], [8, 8], [8, 16], [8, 25], [8, 33], [8, 40], [8, 45], [8, 52], [8, 61], [8, 69], [8, 75], [9, 6], [9, 13], [9, 20], [9, 26], [9, 31], [9, 36], [9, 40], [9, 47], [9, 54], [9, 61], [9, 68], [9, 72], [9, 79], [9, 86], [9, 93], [9, 99], [9, 106], [9, 111], [9, 117], [9, 122], [9, 129], [10, 6], [10, 14], [10, 20], [10, 25], [10, 33], [10, 42], [10, 53], [10, 61], [10, 70], [10, 78], [10, 88], [10, 97], [10, 106], [11, 5], [11, 12], [11, 19], [11, 28], [11, 37], [11, 45], [11, 53], [11, 62], [11, 71], [11, 81], [11, 88], [11, 97], [11, 108], [11, 117], [12, 4], [12, 14], [12, 22], [12, 30], [12, 37], [12, 43], [12, 52], [12, 63], [12, 69], [12, 78], [12, 86], [12, 95], [12, 103], [12, 111], [13, 5], [13, 13], [13, 18], [13, 28], [13, 34], [13, 42], [14, 5], [14, 10], [14, 18], [14, 24], [14, 33], [14, 42], [14, 52], [15, 15], [15, 31], [15, 51], [15, 70], [15, 90], [16, 6], [16, 14], [16, 26], [16, 34], [16, 42], [16, 54], [16, 64], [16, 72], [16, 79], [16, 87], [16, 93], [16, 102], [16, 110], [16, 118], [16, 128], [17, 7], [17, 17], [17, 27], [17, 38], [17, 49], [17, 58], [17, 66], [17, 75], [17, 86], [17, 96], [17, 104], [18, 4], [18, 15], [18, 20], [18, 27], [18, 34], [18, 45], [18, 53], [18, 61], [18, 74], [18, 83], [18, 97], [18, 110], [19, 11], [19, 25], [19, 38], [19, 51], [19, 64], [19, 76], [19, 95], [20, 12], [20, 37], [20, 51], [20, 64], [20, 76], [20, 87], [20, 98], [20, 113], [20, 125], [20, 135], [21, 10], [21, 24], [21, 35], [21, 44], [21, 57], [21, 72], [21, 81], [21, 90], [21, 101], [21, 112], [22, 5], [22, 15], [22, 23], [22, 30], [22, 38], [22, 46], [22, 55], [22, 64], [22, 72], [22, 78], [23, 17], [23, 27], [23, 42], [23, 59], [23, 74], [23, 89], [23, 104], [23, 118], [24, 10], [24, 20], [24, 27], [24, 31], [24, 36], [24, 43], [24, 53], [24, 58], [24, 61], [25, 2], [25, 11], [25, 20], [25, 32], [25, 43], [25, 55], [25, 67], [25, 77], [26, 19], [26, 39], [26, 60], [26, 83], [26, 111], [26, 136], [26, 159], [26, 183], [26, 206], [26, 227], [27, 13], [27, 22], [27, 35], [27, 44], [27, 55], [27, 63], [27, 76], [27, 88], [28, 5], [28, 13], [28, 21], [28, 28], [28, 35], [28, 43], [28, 50], [28, 59], [28, 70], [28, 77], [28, 84], [29, 6], [29, 14], [29, 23], [29, 30], [29, 38], [29, 45], [29, 52], [29, 63], [30, 5], [30, 15], [30, 24], [30, 32], [30, 41], [30, 50], [30, 60], [31, 11], [31, 19], [31, 28], [31, 34], [32, 11], [32, 20], [32, 30], [33, 6], [33, 15], [33, 22], [33, 30], [33, 35], [33, 43], [33, 50], [33, 54], [33, 62], [33, 73], [34, 7], [34, 14], [34, 22], [34, 31], [34, 39], [34, 48], [35, 3], [35, 11], [35, 18], [35, 30], [35, 38], [35, 44], [36, 12], [36, 27], [36, 40], [36, 54], [36, 70], [36, 83], [37, 24], [37, 51], [37, 76], [37, 102], [37, 126], [37, 153], [37, 182], [38, 16], [38, 26], [38, 42], [38, 61], [38, 83], [39, 5], [39, 10], [39, 21], [39, 31], [39, 40], [39, 47], [39, 56], [39, 67], [39, 74], [40, 7], [40, 16], [40, 25], [40, 33], [40, 40], [40, 49], [40, 58], [40, 66], [40, 77], [40, 85], [41, 11], [41, 20], [41, 29], [41, 38], [41, 46], [41, 54], [42, 10], [42, 15], [42, 22], [42, 31], [42, 44], [42, 51], [43, 10], [43, 22], [43, 33], [43, 47], [43, 60], [43, 73], [43, 89], [44, 18], [44, 39], [44, 59], [45, 13], [45, 22], [45, 32], [46, 5], [46, 14], [46, 20], [46, 28], [46, 35], [47, 11], [47, 19], [47, 29], [47, 38], [48, 9], [48, 15], [48, 23], [48, 28], [49, 4], [49, 11], [49, 18], [50, 15], [50, 35], [51, 6], [51, 30], [51, 51], [52, 14], [52, 31], [52, 49], [53, 26], [53, 44], [54, 6], [54, 27], [54, 49], [55, 16], [55, 40], [55, 67], [56, 16], [56, 50], [56, 76], [57, 3], [57, 11], [57, 18], [57, 24], [57, 29], [58, 6], [58, 11], [58, 21], [59, 3], [59, 9], [59, 16], [59, 24], [60, 5], [60, 11], [61, 5], [61, 14], [62, 8], [63, 4], [63, 11], [64, 9], [64, 18], [65, 5], [65, 12], [66, 7], [66, 12], [67, 12], [67, 26], [68, 15], [68, 42], [69, 8], [69, 34], [70, 10], [70, 39], [71, 10], [71, 28], [72, 13], [72, 28], [73, 19], [74, 17], [74, 47], [75, 19], [76, 5], [76, 25], [77, 19], [77, 50], [78, 30], [79, 15], [79, 46], [80, 42], [81, 29], [83, 6], [83, 34], [84, 25], [85, 22], [87, 15], [88, 26], [89, 23], [90, 20], [92, 14], [94, 8], [96, 19], [98, 7], [100, 9], [102, 8], [105, 5], [108, 3], [111, 5], [114, 6]]};
    const JUZ=[[1, 1], [2, 142], [2, 253], [3, 93], [4, 24], [4, 148], [5, 82], [6, 111], [7, 88], [8, 41], [9, 93], [11, 6], [12, 53], [15, 1], [17, 1], [18, 75], [21, 1], [23, 1], [25, 21], [27, 56], [29, 46], [33, 31], [36, 28], [39, 32], [41, 47], [46, 1], [51, 31], [58, 1], [67, 1], [78, 1]],HQ=[[1, 1], [2, 26], [2, 44], [2, 60], [2, 75], [2, 92], [2, 106], [2, 124], [2, 142], [2, 158], [2, 177], [2, 189], [2, 203], [2, 219], [2, 233], [2, 243], [2, 253], [2, 263], [2, 272], [2, 283], [3, 15], [3, 33], [3, 52], [3, 75], [3, 93], [3, 113], [3, 133], [3, 153], [3, 171], [3, 186], [4, 1], [4, 12], [4, 24], [4, 36], [4, 58], [4, 74], [4, 88], [4, 100], [4, 114], [4, 135], [4, 148], [4, 163], [5, 1], [5, 12], [5, 27], [5, 41], [5, 51], [5, 67], [5, 82], [5, 97], [5, 109], [6, 13], [6, 36], [6, 59], [6, 74], [6, 95], [6, 111], [6, 127], [6, 141], [6, 151], [7, 1], [7, 31], [7, 47], [7, 65], [7, 88], [7, 117], [7, 142], [7, 156], [7, 171], [7, 189], [8, 1], [8, 22], [8, 41], [8, 61], [9, 1], [9, 19], [9, 34], [9, 46], [9, 60], [9, 75], [9, 93], [9, 111], [9, 122], [10, 11], [10, 26], [10, 53], [10, 71], [10, 90], [11, 6], [11, 24], [11, 41], [11, 61], [11, 84], [11, 108], [12, 7], [12, 30], [12, 53], [12, 77], [12, 101], [13, 5], [13, 19], [13, 35], [14, 10], [14, 28], [15, 1], [15, 50], [16, 1], [16, 30], [16, 51], [16, 75], [16, 90], [16, 111], [17, 1], [17, 23], [17, 50], [17, 70], [17, 99], [18, 17], [18, 32], [18, 51], [18, 75], [18, 99], [19, 22], [19, 59], [20, 1], [20, 55], [20, 83], [20, 111], [21, 1], [21, 29], [21, 51], [21, 83], [22, 1], [22, 19], [22, 38], [22, 60], [23, 1], [23, 36], [23, 75], [24, 1], [24, 21], [24, 35], [24, 53], [25, 1], [25, 21], [25, 53], [26, 1], [26, 52], [26, 111], [26, 181], [27, 1], [27, 27], [27, 56], [27, 82], [28, 12], [28, 29], [28, 51], [28, 76], [29, 1], [29, 26], [29, 46], [30, 1], [30, 31], [30, 54], [31, 22], [32, 11], [33, 1], [33, 18], [33, 31], [33, 51], [33, 60], [34, 10], [34, 24], [34, 46], [35, 15], [35, 41], [36, 28], [36, 60], [37, 22], [37, 83], [37, 145], [38, 21], [38, 52], [39, 8], [39, 32], [39, 53], [40, 1], [40, 21], [40, 41], [40, 66], [41, 9], [41, 25], [41, 47], [42, 13], [42, 27], [42, 51], [43, 24], [43, 57], [44, 17], [45, 12], [46, 1], [46, 21], [47, 10], [47, 33], [48, 18], [49, 1], [49, 14], [50, 27], [51, 31], [52, 24], [53, 26], [54, 9], [55, 1], [56, 1], [56, 75], [57, 16], [58, 1], [58, 14], [59, 11], [60, 7], [62, 1], [63, 4], [65, 1], [66, 1], [67, 1], [68, 1], [69, 1], [70, 19], [72, 1], [73, 20], [75, 1], [76, 19], [78, 1], [80, 1], [82, 1], [84, 1], [87, 1], [90, 1], [94, 1], [100, 9]],SAJ=[[7, 206], [13, 15], [16, 50], [17, 109], [19, 58], [22, 18], [22, 77], [25, 60], [27, 26], [32, 15], [38, 24], [41, 38], [53, 62], [84, 21], [96, 19]];
    const $=id=>document.getElementById(id);
    const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
    const ld=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}};
    const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
    const toast=m=>{try{showToast(m);}catch(e){}};
    const reduce=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    const HQM={}; HQ.forEach((x,i)=>HQM[x[0]+':'+x[1]]=i+1);
    const SAJM={}; SAJ.forEach(x=>SAJM[x[0]+':'+x[1]]=1);
    const cmp=(a,b)=>a[0]-b[0]||a[1]-b[1];
    function pageOf(s,a){ let lo=0,hi=603; while(lo<hi){ const mid=(lo+hi+1)>>1; if(cmp(PAGES.f[mid],[s,a])<=0) lo=mid; else hi=mid-1; } return lo+1; }
    function juzOf(s,a){ let j=1; for(let i=0;i<30;i++){ if(cmp(JUZ[i],[s,a])<=0) j=i+1; } return j; }
    const BISM='بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
    const _dn=x=>x.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/\u0671/g,'\u0627');
    const BISM4=['\u0628\u0633\u0645','\u0627\u0644\u0644\u0647','\u0627\u0644\u0631\u062D\u0645\u0646','\u0627\u0644\u0631\u062D\u064A\u0645'];
    function cutBism(t){
      let i=0, word='', words=[];
      while(i<t.length && words.length<4){
        const c=t[i];
        if(c==='<'){ const j=t.indexOf('>',i); if(j<0) return t; i=j+1; continue; }
        if(/\s/.test(c)){ if(word){ words.push(word); word=''; } i++; continue; }
        word+=c; i++;
      }
      if(word && words.length<4){ words.push(word); }
      if(words.length===4 && BISM4.every((x,k)=>_dn(words[k])===x)) return t.slice(i).replace(/^[\s\u00A0]+/,'');
      return t;
    }
    const stripB=(t,s,a)=>{ t=String(t||'').replace('\ufeff',''); return (a===1&&s!==1)?cutBism(t):t; };
    const esc=t=>t.replace(/</g,'&lt;');
    const tajMem={};
    async function tajOf(s){ if(tajMem[s]) return tajMem[s]; const t=await window.__tajSurah(s); return tajMem[s]=t; }
    let tajOn=ld('noor_read_taj',false), th=ld('noor_mk_theme','paper');
    let mkZoom=Math.max(1,Math.min(2.6,+ld('noor_mk_zoom',1)||1));
    let cur=ld('noor_mk_page',1), wide=false, busy=false, following=false, nowKey='', selKey='', token=0;
    const mk=$('mushaf'), book=$('mk-book'), stage=$('mk-stage');

    async function pageEl(p, edge){
      const all=await ensureQuranText(); const el=document.createElement('div'); el.className='mk-pg '+(edge||''); el.dataset.p=p;
      if(p<1||p>604){ el.innerHTML='<div class="mk-frame"></div>'; return el; }
      const f=PAGES.f[p-1], l=PAGES.l[p-1]; let html='', first=null, labels=[];
      for(let s=f[0]; s<=l[0]; s++){
        const a0=s===f[0]?f[1]:1, a1=s===l[0]?l[1]:all[s].length;
        let tj=null; if(tajOn){ try{ const t=await tajOf(s); if(t.length===all[s].length) tj=t; }catch(e){} }
        for(let a=a0;a<=a1;a++){
          if(!first) first=[s,a];
          if(a===1){ html+='<div class="mk-sb">سورة '+SUWAR[s-1].name+'</div>'; if(s!==1&&s!==9) html+='<div class="mk-bism">'+esc((all[1]&&all[1][0])||BISM)+'</div>'; }
          const q=HQM[s+':'+a]; if(q){ html+='<span class="mk-hz">۞</span>'; const h=Math.ceil(q/4), part=(q-1)%4; labels.push((['','ربع ','نصف ','ثلاثة أرباع '][part])+'الحزب '+AR(h)); }
          const txt=tj?window.__tjHtml(stripB(tj[a-1],s,a)):esc(stripB(all[s][a-1],s,a));
          html+='<span class="mk-ay" data-s="'+s+'" data-a="'+a+'">'+txt+'<span class="mk-n">﴿'+AR(a)+'﴾</span>'+(SAJM[s+':'+a]?'<span class="mk-sj">۩</span>':'')+'</span> ';
        }
      }
      const sname=SUWAR[first[0]-1].name;
      el.innerHTML='<div class="mk-frame"><div class="mk-hd"><span>سورة '+sname+'</span><span class="hd-c">'+labels.join(' · ')+'</span><span>الجزء '+AR(juzOf(first[0],first[1]))+'</span></div><div class="mk-body"><div class="mk-text">'+html+'</div></div><div class="mk-ft"><span class="mk-num">'+AR(p)+'</span></div></div><i class="mk-shade"></i>';
      return el;
    }
    function fit(el){
      const body=el.querySelector('.mk-body'), tx=el.querySelector('.mk-text'); if(!body||!tx) return;
      const avail=body.clientHeight-2; if(avail<24) return;
      const pw=el.clientWidth||300; let lo=6, hi=Math.min(38,pw/9), best=lo;
      body.classList.remove('zoomed');
      for(let i=0;i<10;i++){ const mid=(lo+hi)/2; body.style.fontSize=mid+'px'; if(tx.getBoundingClientRect().height<=avail){ best=mid; lo=mid; } else hi=mid; }
      body.style.fontSize=(best*mkZoom).toFixed(1)+'px';
      const z=mkZoom>1.001;
      body.classList.toggle('zoomed', z);
      body.classList.toggle('scrolls', z && tx.getBoundingClientRect().height>avail+1);
    }
    function fitBook(){ const pgs=[...book.querySelectorAll('.mk-pg')]; pgs.forEach(fit);
      if(wide&&pgs.length===2){ const bs=pgs.map(el=>el.querySelector('.mk-body')).filter(Boolean);
        if(bs.length===2){ const m=Math.min(parseFloat(bs[0].style.fontSize)||99,parseFloat(bs[1].style.fontSize)||99); if(m<99) bs.forEach(x=>x.style.fontSize=m+'px'); } } }
    let fitT=0; function refit(){ clearTimeout(fitT); fitT=setTimeout(()=>{ try{ fitBook(); }catch(e){} },80); }
    try{ if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>refit()); }catch(e){}
    function layout(){
      const r=stage.getBoundingClientRect(); wide=innerWidth>=900;
      let pw=wide?Math.min(r.width/2-10,(r.height-16)*0.68):Math.min(r.width-14,(r.height-12)*0.68);
      pw=Math.max(200,Math.floor(pw)); const ph=Math.floor(pw/0.68);
      book.style.setProperty('--pw',pw+'px'); book.style.setProperty('--ph',ph+'px'); book.style.setProperty('--bw',(wide?pw*2:pw)+'px');
    }
    const slot=c=>{ const d=document.createElement('div'); d.className='mk-slot '+c; return d; };
    const R=p=>wide?(p%2===1?p:p-1):p;
    function mount(slotEl,el){ slotEl.appendChild(el); fit(el); refit(); return el; }
    async function render(p){
      const my=++token; cur=Math.max(1,Math.min(604,p)); const r0=R(cur); book.innerHTML='';
      const sr=slot('r'); book.appendChild(sr);
      const pr=await pageEl(r0,wide?'edge-l':'edge-r'); if(my!==token) return; mount(sr,pr);
      if(wide){ const sl=slot('l'); book.appendChild(sl); const pl=await pageEl(r0+1,'edge-r'); if(my!==token) return; mount(sl,pl);
        const bR=pr.querySelector('.mk-body'), bL=pl.querySelector('.mk-body');
        if(bR&&bL){ const m=Math.min(parseFloat(bR.style.fontSize)||99,parseFloat(bL.style.fontSize)||99); if(m<99){ bR.style.fontSize=m+'px'; bL.style.fontSize=m+'px'; } } }
      meta(); applyMarks();
    }
    function meta(){
      const r0=R(cur); const f=PAGES.f[r0-1];
      $('mk-title').textContent='سورة '+SUWAR[f[0]-1].name+' — الجزء '+AR(juzOf(f[0],f[1]));
      $('mk-pnum').textContent=AR(wide?r0:cur)+(wide&&r0<604?'–'+AR(r0+1):'');
      $('mk-range').value=r0; $('mk-sel-s').value=f[0]; $('mk-sel-j').value=juzOf(f[0],f[1]);
      sv('noor_mk_page',r0);
    }
    function applyMarks(){
      book.querySelectorAll('.mk-ay.now').forEach(x=>x.classList.remove('now'));
      book.querySelectorAll('.mk-ay.sel').forEach(x=>x.classList.remove('sel'));
      if(nowKey){ const [s,a]=nowKey.split(':'); book.querySelectorAll('.mk-ay[data-s="'+s+'"][data-a="'+a+'"]').forEach(x=>x.classList.add('now')); }
      if(selKey){ const [s,a]=selKey.split(':'); book.querySelectorAll('.mk-ay[data-s="'+s+'"][data-a="'+a+'"]').forEach(x=>x.classList.add('sel')); }
    }
    const done=(el,fn)=>{ let ok=false; const f=()=>{ if(ok) return; ok=true; fn(); }; el.addEventListener('animationend',f,{once:true}); setTimeout(f,1100); };
    async function go(p,dir){
      p=Math.max(1,Math.min(604,p)); const target=R(p); if(busy) return;
      if(target===R(cur)&&book.children.length){ cur=p; meta(); return; }
      const fwd=dir!==undefined?dir>0:target>R(cur);
      if(!book.children.length||reduce()||dir===0||Math.abs(target-R(cur))>2){ return render(p); }
      busy=true; const my=++token; const r0=R(cur);
      try{
        if(!wide){
          const old=book.querySelector('.mk-slot.r .mk-pg'); const sr=book.querySelector('.mk-slot.r');
          const nx=await pageEl(target,'edge-r'); if(my!==token){busy=false;return;}
          if(fwd){ nx.style.zIndex=1; sr.appendChild(nx); fit(nx); old.classList.add('pg-flip-fwd'); done(old,()=>{ old.remove(); nx.style.zIndex=''; cur=p; meta(); applyMarks(); busy=false; }); }
          else { nx.classList.add('pg-flip-back'); sr.appendChild(nx); fit(nx); done(nx,()=>{ old.remove(); nx.classList.remove('pg-flip-back'); cur=p; meta(); applyMarks(); busy=false; }); }
          return;
        }
        const sr=book.querySelector('.mk-slot.r'), sl=book.querySelector('.mk-slot.l');
        const oldR=sr.querySelector('.mk-pg'), oldL=sl.querySelector('.mk-pg');
        const leaf=document.createElement('div'); leaf.className='mk-leaf '+(fwd?'fwd':'bck');
        const front=document.createElement('div'), back=document.createElement('div'); front.className='face front'; back.className='face back'; leaf.append(front,back);
        if(fwd){
          const nR=await pageEl(target,'edge-l'), nL=await pageEl(target+1,'edge-r'); if(my!==token){busy=false;return;}
          front.appendChild(oldL); sl.appendChild(nL); fit(nL); back.appendChild(nR); book.appendChild(leaf); fit(nR);
          done(leaf,()=>{ leaf.remove(); sr.innerHTML=''; mount(sr,nR); cur=p; meta(); applyMarks(); busy=false; });
        } else {
          const nR=await pageEl(target,'edge-l'), nL=await pageEl(target+1,'edge-r'); if(my!==token){busy=false;return;}
          front.appendChild(oldR); sr.appendChild(nR); fit(nR); back.appendChild(nL); book.appendChild(leaf); fit(nL);
          done(leaf,()=>{ leaf.remove(); sl.innerHTML=''; mount(sl,nL); cur=p; meta(); applyMarks(); busy=false; });
        }
      }catch(e){ busy=false; render(p); }
    }
    const step=n=>go(R(cur)+(wide?2*n:n),n);
    window.openMushaf=function(p){
      if(!p){ const l=ld('noor_read_last',null); p=ld('noor_mk_page',0)||(l&&l.s?pageOf(l.s,l.a||1):1); }
      mk.classList.add('open'); mk.setAttribute('aria-hidden','false');
      requestAnimationFrame(()=>{ layout(); render(p); });
      const h=$('mk-hint'); h.style.opacity=.96; clearTimeout(window.__mkHintT); window.__mkHintT=setTimeout(()=>h.style.opacity=0,3000);
    };
    window.mkPageOf=pageOf;
    function close(){ mk.classList.remove('open'); mk.setAttribute('aria-hidden','true'); $('mk-sheet').classList.remove('open'); try{ if(window.lastUIRefresh) window.lastUIRefresh(); }catch(e){} }
    // عناصر التحكم
    for(let i=1;i<=114;i++){ const o=document.createElement('option'); o.value=i; o.textContent=AR(i)+'. '+SUWAR[i-1].name; $('mk-sel-s').appendChild(o); }
    for(let i=1;i<=30;i++){ const o=document.createElement('option'); o.value=i; o.textContent='الجزء '+AR(i); $('mk-sel-j').appendChild(o); }
    $('mk-close').onclick=close;
    $('mk-next').onclick=()=>step(1); $('mk-prev').onclick=()=>step(-1);
    $('mk-sel-s').onchange=e=>go(pageOf(+e.target.value,1),0);
    $('mk-sel-j').onchange=e=>{ const j=JUZ[+e.target.value-1]; go(pageOf(j[0],j[1]),0); };
    $('mk-go').onclick=()=>{ const n=parseInt($('mk-in').value); if(n>=1&&n<=604){ go(n,0); $('mk-in').value=''; } else toast('اكتب رقم صفحة من ١ إلى ٦٠٤'); };
    $('mk-in').onkeydown=e=>{ if(e.key==='Enter') $('mk-go').click(); };
    $('mk-range').oninput=e=>{ $('mk-pnum').textContent=AR(e.target.value); };
    $('mk-range').onchange=e=>go(+e.target.value,0);
    function applyTh(){ mk.dataset.th=th; $('mk-th').classList.toggle('on',th==='night'); sv('noor_mk_theme',th); }
    applyTh(); $('mk-th').onclick=()=>{ th=th==='paper'?'night':'paper'; applyTh(); };
    function setZoom(z,quiet){ mkZoom=Math.max(1,Math.min(2.6,Math.round(z*20)/20)); sv('noor_mk_zoom',mkZoom);
      const on=mkZoom>1.001; $('mk-zin').classList.toggle('on',on); $('mk-zout').classList.toggle('on',on);
      fitBook(); if(!quiet) toast('حجم خط المصحف: '+AR(Math.round(mkZoom*100))+'٪'); }
    function zoomUI(){ const on=mkZoom>1.001; $('mk-zin').classList.toggle('on',on); $('mk-zout').classList.toggle('on',on); }
    zoomUI(); $('mk-zin').onclick=()=>setZoom(mkZoom+0.15); $('mk-zout').onclick=()=>setZoom(mkZoom-0.15);
    function tajUI(){ $('mk-taj').classList.toggle('on',tajOn); }
    tajUI(); $('mk-taj').onclick=()=>{ tajOn=!tajOn; sv('noor_read_taj',tajOn); tajUI(); render(cur); };
    document.addEventListener('keydown',e=>{ if(!mk.classList.contains('open')) return; if(e.key==='Escape') close(); else if(e.key==='ArrowLeft') step(1); else if(e.key==='ArrowRight') step(-1); });
    let rzT=0; addEventListener('resize',()=>{ if(!mk.classList.contains('open')) return; clearTimeout(rzT); rzT=setTimeout(()=>{ layout(); render(cur); },180); });
    // سحب
    let sx=0,sy=0,sd=false; const pts=new Map(); let pinch0=0, zoom0=1;
    stage.addEventListener('pointerdown',e=>{ pts.set(e.pointerId,{x:e.clientX,y:e.clientY}); sx=e.clientX; sy=e.clientY; sd=true;
      if(pts.size===2){ const v=[...pts.values()]; pinch0=Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y); zoom0=mkZoom; sd=false; } });
    stage.addEventListener('pointermove',e=>{ if(!pts.has(e.pointerId)) return; pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(pts.size===2&&pinch0>4){ const v=[...pts.values()]; const d=Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y); setZoom(zoom0*d/pinch0,true); if(e.cancelable) e.preventDefault(); } });
    stage.addEventListener('pointercancel',e=>{ pts.delete(e.pointerId); pinch0=0; sd=false; });
    stage.addEventListener('pointerup',e=>{ pts.delete(e.pointerId); if(pts.size<2) pinch0=0; if(!sd) return; sd=false;
      const dx=e.clientX-sx, dy=e.clientY-sy; if(mkZoom>1.001) return;
      if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3){ step(dx>0?1:-1); e.preventDefault(); } });
    // آية: ورقة التفسير والتشغيل
    let sel=null;
    book.addEventListener('click',async e=>{
      const a=e.target.closest('.mk-ay'); if(!a) return; const s=+a.dataset.s, n=+a.dataset.a;
      selKey=s+':'+n; applyMarks(); sel={s,a:n};
      const sh=$('mk-sheet'); sh.classList.add('open');
      $('mk-tt').textContent='سورة '+SUWAR[s-1].name+' — الآية '+AR(n);
      const all=await ensureQuranText(); $('mk-ta').textContent=stripB(all[s][n-1],s,n);
      $('mk-tf').innerHTML='<div class="skel skel-line" style="width:90%"></div><div class="skel skel-line" style="width:60%"></div>';
      const ed=$('mk-tf-ed').value||window.__tafsirEd();
      let v=null; try{ v=await window.__tafsir(ed,s,n); }catch(e){}
      sel.t=v?v.text:null; tfClamp($('mk-tf'), $('mk-tf').parentElement, v?v.text:'تعذر تحميل التفسير. تحقق من الاتصال بالإنترنت.');
      $('mk-tfsrc').textContent=(v?('المصدر: '+v.srcName+' — عبر '+(v.src||'api.alquran.cloud')+'. '):'')+'توزيع الآيات على الصفحات وحدود الأجزاء والأحزاب: api.alquran.cloud.';
    });
    $('mk-sh-close').onclick=()=>{ $('mk-sheet').classList.remove('open'); selKey=''; applyMarks(); };
    window.__mkSel=function(){ try{ return sel?{s:sel.s,a:sel.a}:null; }catch(e){ return null; } };
    (function initTfSel(){
      const sl=$('mk-tf-ed'); if(!sl||!window.__tfList) return;
      Object.entries(window.__tfList).forEach(([k,v])=>{ const o=document.createElement('option'); o.value=k; o.textContent=v.n; sl.appendChild(o); });
      sl.value=window.__tafsirEd?window.__tafsirEd():'ar.muyassar';
      sl.onchange=()=>{ const a=sel&&book.querySelector('.mk-ay[data-s="'+sel.s+'"][data-a="'+sel.a+'"]'); if(a) a.click(); };
    })();
    $('mk-sh-srs').onclick=()=>{ if(!sel) return; const n=window.__srsAdd?window.__srsAdd(sel.s,sel.a):false; toast(n?'أُضيفت الآية للمراجعة':'الآية مضافة بالفعل للمراجعة'); if(window.__srsRefresh) window.__srsRefresh(); };
    $('mk-sh-mark').onclick=()=>{ if(!sel) return; sv('noor_read_last',{s:sel.s,a:sel.a}); toast('تم حفظ موضعك: الآية '+AR(sel.a)); };
    $('mk-sh-play').onclick=()=>{ if(!sel) return; following=true; try{ jumpToAyah(sel.s,sel.a,true); }catch(e){ toast('تعذر التشغيل'); } };
    $('mk-sh-copy').onclick=async()=>{ if(!sel) return; const all=await ensureQuranText(); const out=stripB((all[sel.s]&&all[sel.s][sel.a-1])||'',sel.s,sel.a)+' ﴿'+AR(sel.a)+'﴾ [سورة '+SUWAR[sel.s-1].name+']'+(sel.t?'\n\nالتفسير: '+sel.t:'')+'\n\n— نور الإيمان'; try{ await navigator.clipboard.writeText(out); toast('تم النسخ'); }catch(e){ toast('تعذر النسخ تلقائياً'); } };
    // تشغيل ومتابعة داخل المصحف
    function playingKey(){ if(audioEl.paused||state.mode!=='ayah'||!state.ayahData) return ''; const a=state.ayahData.ayahs[state.ayahIdx]; return a?((state.ayahSurahIdx+1)+':'+a.numberInSurah):''; }
    function follow(){
      if(!mk.classList.contains('open')) return;
      const k=playingKey(); $('mk-play').textContent=k?'⏸ إيقاف':'▶ تشغيل ومتابعة';
      if(k===nowKey) return; nowKey=k; applyMarks();
      if(k&&following){ const [s,a]=k.split(':').map(Number); const p=pageOf(s,a); if(R(p)!==R(cur)) go(p,p>cur?1:-1); }
    }
    ['timeupdate','play','pause','loadedmetadata'].forEach(ev=>audioEl.addEventListener(ev,follow));
    $('mk-play').onclick=()=>{
      if(!audioEl.paused&&nowKey){ audioEl.pause(); following=false; return; }
      let s,a; if(sel&&selKey){ s=sel.s; a=sel.a; } else { const f=PAGES.f[R(cur)-1]; s=f[0]; a=f[1]; }
      following=true; try{ jumpToAyah(s,a,true); }catch(e){ toast('تعذر التشغيل'); }
    };
    // مداخل
    const hb=$('home-mk-btn'); if(hb) hb.onclick=e=>{ e.stopPropagation(); openMushaf(); };
    const hc=$('home-mk-card'); if(hc){ hc.onclick=()=>openMushaf(); hc.onkeydown=e=>{ if(e.key==='Enter') openMushaf(); }; }
    const rb=$('rd-mushaf'); if(rb) rb.onclick=()=>{ const l=ld('noor_read_last',{s:1,a:1}); document.getElementById('rd-close').click(); openMushaf(pageOf(l.s||1,l.a||1)); };
    const pm=document.addEventListener('click',e=>{ const b=e.target.closest('#plan-open-mk'); if(b){ const c=JSON.parse(b.dataset.p); openMushaf(c); } });
    // تموّج الأزرار
    document.addEventListener('pointerdown',e=>{
      const b=e.target.closest('.btn-gold,.btn-ghost'); if(!b||reduce()) return;
      const r=b.getBoundingClientRect(), d=Math.max(r.width,r.height)*1.6; const s=document.createElement('span'); s.className='ripple';
      s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px;';
      b.classList.add('ripple-host'); b.appendChild(s); setTimeout(()=>s.remove(),600);
    },{passive:true});
  })();
  