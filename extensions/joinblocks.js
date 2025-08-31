/*
   Created with ExtForge
   https://jwklong.github.io/extforge
*/
(async function (Scratch) {
    if (!Scratch.extensions.unsandboxed) {
        alert("This extension needs to be unsandboxed to run!");
        return;
    }

    const ExtForge = {
        Broadcasts: new function () {
            this.raw_ = {};
            this.register = (name, blocks) => {
                this.raw_[name] = blocks;
            };
            this.execute = async (name) => {
                if (this.raw_[name]) {
                    await this.raw_[name]();
                }
            };
        },

        Variables: new function () {
            this.raw_ = {};
            this.set = (name, value) => {
                this.raw_[name] = value;
            };
            this.get = (name) => {
                return this.raw_[name] ?? null;
            };
        },

        Vector: class {
            constructor(x = 0, y = 0) {
                this.x = x;
                this.y = y;
            }

            static from(v) {
                if (v instanceof ExtForge.Vector) return v;
                if (Array.isArray(v)) return new ExtForge.Vector(Number(v[0]), Number(v[1]));
                if (typeof v === "object") return new ExtForge.Vector(Number(v.x), Number(v.y));
                return new ExtForge.Vector();
            }

            add(v) {
                v = ExtForge.Vector.from(v);
                return new ExtForge.Vector(this.x + v.x, this.y + v.y);
            }

            set(x, y) {
                return new ExtForge.Vector(x ?? this.x, y ?? this.y);
            }
        },

        Utils: {
            setList: (list, index, value) => {
                list[index] = value;
                return list;
            },
            lists_foreach: {
                index: [0],
                value: [null],
                depth: 0
            },
            countString: (x, y) => {
                return y.length === 0 ? 0 : x.split(y).length - 1;
            }
        }
    };

    class Extension {
        getInfo() {
            return {
                id: "joinblocks",
                name: "More Join Blocks",
                color1: "#13aa35",
                blocks: [
                    {
                        opcode: "block_d3e7f238b7cc1ec1",
                        text: "join [a] [b] [c]",
                        blockType: "reporter",
                        arguments: {
                            a: { type: "string", defaultValue: "hi" },
                            b: { type: "string", defaultValue: "hello" },
                            c: { type: "string", defaultValue: "banana" }
                        }
                    },
                    {
                        opcode: "block_1bfe2aa869a00a64",
                        text: "join [a] [b] [c] [d]",
                        blockType: "reporter",
                        arguments: {
                            a: { type: "string", defaultValue: "hi" },
                            b: { type: "string", defaultValue: "hello" },
                            c: { type: "string", defaultValue: "banana" },
                            d: { type: "string", defaultValue: "apple" }
                        }
                    }
                ]
            };
        }

        block_d3e7f238b7cc1ec1(args) {
            return args.a + args.b + args.c;
        }

        block_1bfe2aa869a00a64(args) {
            return args.a + args.b + args.c + args.d;
        }
    }

    Scratch.extensions.register(new Extension());
})(Scratch);
