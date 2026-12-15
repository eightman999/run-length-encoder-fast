// For each .in case file in the input directory, read the first line as the
// count T of strings, then run-length encode each of the following T strings
// with the regex /(.)\1*/g: match a char followed by repeats of itself and
// replace each run with its length plus the char. Results go to the matching
// .out file in the output directory.
// The encoder is deterministic and runs in linear time in the input size.
fs=require("fs");I=process.env.MAKEFUN_INPUT_DIR||"/input";O=process.env.MAKEFUN_OUTPUT_DIR||"/output";fs.mkdirSync(O,{recursive:true});for(f of fs.readdirSync(I))if(f.endsWith(".in")){L=fs.readFileSync(I+"/"+f,"utf8").split("\n");fs.writeFileSync(O+"/"+f.slice(0,-3)+".out",L.slice(1,+L[0]+1).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join("\n")+"\n")}
