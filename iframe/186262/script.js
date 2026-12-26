(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Pupil = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("Ah8B9IAAj5ID5AAIAAD5g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Pupil, new cjs.Rectangle(-12.5,-12.5,25,25), null);


(lib.Leg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// C_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("Ag+aDMAAAg0FIB9AAMAAAA0Fg");
	this.shape.setTransform(-6.25,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// C_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgeaDIg/6DIAA6CIC7AAMAAAA0Fg");
	this.shape_1.setTransform(3.125,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Leg, new cjs.Rectangle(-12.5,-166.7,25,333.5), null);


(lib.Hat_Button = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A0TJ6IAAiZIHRnPIHcg4IBhm5ICciaIGtAAIBwH0INghnIAAGWInRHQg");
	this.shape.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Hat_Button, new cjs.Rectangle(-130,-63.4,260,126.9), null);


(lib.Flamingo_Button = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A4NabIJlr3IDojoIJxC9Io05sIDpjoIB1geIiHoGICaibIK+AAIiHINII6iRIAAJyIDdjdIHSKXIn3MQIkRD6IAApDIm2lxICQiQIm8hzIKDdSIjpDog");
	this.shape.setTransform(0,-0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Flamingo_Button, new cjs.Rectangle(-155,-169.1,310,338.2), null);


(lib.Eye = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// C_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#990000").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape.setTransform(-7.725,7.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A00012").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_1.setTransform(-7.725,7.725);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A80024").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_2.setTransform(-7.725,7.725);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#AF0037").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_3.setTransform(-7.725,7.725);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#B60049").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_4.setTransform(-7.725,7.725);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#BD005B").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_5.setTransform(-7.725,7.725);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#C5006D").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_6.setTransform(-7.725,7.725);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CC0080").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_7.setTransform(-7.725,7.725);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D30092").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_8.setTransform(-7.725,7.725);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#DB00A4").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_9.setTransform(-7.725,7.725);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#E200B6").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_10.setTransform(-7.725,7.725);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#E900C8").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_11.setTransform(-7.725,7.725);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F000DB").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_12.setTransform(-7.725,7.725);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F800ED").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_13.setTransform(-7.725,7.725);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FF00FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_14.setTransform(-7.725,7.725);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#ED00FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_15.setTransform(-7.725,7.725);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#DB00FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_16.setTransform(-7.725,7.725);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#C800FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_17.setTransform(-7.725,7.725);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#B600FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_18.setTransform(-7.725,7.725);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#A400FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_19.setTransform(-7.725,7.725);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#9200FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_20.setTransform(-7.725,7.725);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#8000FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_21.setTransform(-7.725,7.725);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#6D00FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_22.setTransform(-7.725,7.725);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#5B00FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_23.setTransform(-7.725,7.725);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#4900FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_24.setTransform(-7.725,7.725);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#3700FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_25.setTransform(-7.725,7.725);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#2400FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_26.setTransform(-7.725,7.725);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#1200FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_27.setTransform(-7.725,7.725);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#0000FF").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_28.setTransform(-7.725,7.725);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#000DF9").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_29.setTransform(-7.725,7.725);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#001AF3").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_30.setTransform(-7.725,7.725);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#0027EC").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_31.setTransform(-7.725,7.725);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#0034E6").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_32.setTransform(-7.725,7.725);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#0041E0").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_33.setTransform(-7.725,7.725);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#004EDA").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_34.setTransform(-7.725,7.725);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#005BD4").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_35.setTransform(-7.725,7.725);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#0067CD").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_36.setTransform(-7.725,7.725);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#0074C7").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_37.setTransform(-7.725,7.725);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#0081C1").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_38.setTransform(-7.725,7.725);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#008EBB").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_39.setTransform(-7.725,7.725);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#009BB4").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_40.setTransform(-7.725,7.725);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#00A8AE").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_41.setTransform(-7.725,7.725);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#00B5A8").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_42.setTransform(-7.725,7.725);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#00AF9C").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_43.setTransform(-7.725,7.725);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#00AA90").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_44.setTransform(-7.725,7.725);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#00A484").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_45.setTransform(-7.725,7.725);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#009E78").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_46.setTransform(-7.725,7.725);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#00996C").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_47.setTransform(-7.725,7.725);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#009360").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_48.setTransform(-7.725,7.725);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#008E54").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_49.setTransform(-7.725,7.725);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#008848").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_50.setTransform(-7.725,7.725);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#00823C").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_51.setTransform(-7.725,7.725);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#007D30").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_52.setTransform(-7.725,7.725);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#007724").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_53.setTransform(-7.725,7.725);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#007118").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_54.setTransform(-7.725,7.725);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#006C0C").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_55.setTransform(-7.725,7.725);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#006600").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_56.setTransform(-7.725,7.725);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#0D6B00").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_57.setTransform(-7.725,7.725);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#1A7100").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_58.setTransform(-7.725,7.725);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#277600").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_59.setTransform(-7.725,7.725);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#347C00").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_60.setTransform(-7.725,7.725);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#418100").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_61.setTransform(-7.725,7.725);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#4E8700").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_62.setTransform(-7.725,7.725);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#5C8C00").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_63.setTransform(-7.725,7.725);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#699100").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_64.setTransform(-7.725,7.725);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#769700").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_65.setTransform(-7.725,7.725);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#839C00").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_66.setTransform(-7.725,7.725);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#90A200").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_67.setTransform(-7.725,7.725);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#9DA700").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_68.setTransform(-7.725,7.725);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#AAAD00").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_69.setTransform(-7.725,7.725);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#B7B200").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_70.setTransform(-7.725,7.725);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#B5A500").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_71.setTransform(-7.725,7.725);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#B39900").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_72.setTransform(-7.725,7.725);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#B18C00").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_73.setTransform(-7.725,7.725);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#AE7F00").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_74.setTransform(-7.725,7.725);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#AC7200").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_75.setTransform(-7.725,7.725);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#AA6600").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_76.setTransform(-7.725,7.725);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#A85900").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_77.setTransform(-7.725,7.725);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#A64C00").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_78.setTransform(-7.725,7.725);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#A44000").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_79.setTransform(-7.725,7.725);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#A23300").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_80.setTransform(-7.725,7.725);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#9F2600").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_81.setTransform(-7.725,7.725);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#9D1900").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_82.setTransform(-7.725,7.725);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#9B0D00").s().p("Ah8G0IjjtnIK/AAIjjNng");
	this.shape_83.setTransform(-7.725,7.725);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_34}]},1).to({state:[{t:this.shape_35}]},1).to({state:[{t:this.shape_36}]},1).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).to({state:[{t:this.shape_39}]},1).to({state:[{t:this.shape_40}]},1).to({state:[{t:this.shape_41}]},1).to({state:[{t:this.shape_42}]},1).to({state:[{t:this.shape_42}]},1).to({state:[{t:this.shape_43}]},1).to({state:[{t:this.shape_44}]},1).to({state:[{t:this.shape_45}]},1).to({state:[{t:this.shape_46}]},1).to({state:[{t:this.shape_47}]},1).to({state:[{t:this.shape_48}]},1).to({state:[{t:this.shape_49}]},1).to({state:[{t:this.shape_50}]},1).to({state:[{t:this.shape_51}]},1).to({state:[{t:this.shape_52}]},1).to({state:[{t:this.shape_53}]},1).to({state:[{t:this.shape_54}]},1).to({state:[{t:this.shape_55}]},1).to({state:[{t:this.shape_56}]},1).to({state:[{t:this.shape_56}]},1).to({state:[{t:this.shape_57}]},1).to({state:[{t:this.shape_58}]},1).to({state:[{t:this.shape_59}]},1).to({state:[{t:this.shape_60}]},1).to({state:[{t:this.shape_61}]},1).to({state:[{t:this.shape_62}]},1).to({state:[{t:this.shape_63}]},1).to({state:[{t:this.shape_64}]},1).to({state:[{t:this.shape_65}]},1).to({state:[{t:this.shape_66}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_68}]},1).to({state:[{t:this.shape_69}]},1).to({state:[{t:this.shape_70}]},1).to({state:[{t:this.shape_70}]},1).to({state:[{t:this.shape_71}]},1).to({state:[{t:this.shape_72}]},1).to({state:[{t:this.shape_73}]},1).to({state:[{t:this.shape_74}]},1).to({state:[{t:this.shape_75}]},1).to({state:[{t:this.shape_76}]},1).to({state:[{t:this.shape_77}]},1).to({state:[{t:this.shape_78}]},1).to({state:[{t:this.shape_79}]},1).to({state:[{t:this.shape_80}]},1).to({state:[{t:this.shape_81}]},1).to({state:[{t:this.shape_82}]},1).to({state:[{t:this.shape_83}]},1).to({state:[{t:this.shape}]},1).wait(1));

	// C_2
	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#510000").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_84.setTransform(23.85,0);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#56000B").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_85.setTransform(23.85,0);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#5B0016").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_86.setTransform(23.85,0);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#600021").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_87.setTransform(23.85,0);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#66002C").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_88.setTransform(23.85,0);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#6B0037").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_89.setTransform(23.85,0);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#700042").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_90.setTransform(23.85,0);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#75004D").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_91.setTransform(23.85,0);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#7A0057").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_92.setTransform(23.85,0);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#7F0062").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_93.setTransform(23.85,0);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#84006D").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_94.setTransform(23.85,0);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#8A0078").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_95.setTransform(23.85,0);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#8F0083").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_96.setTransform(23.85,0);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#94008E").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_97.setTransform(23.85,0);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#990099").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_98.setTransform(23.85,0);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#8E0097").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_99.setTransform(23.85,0);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#830094").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_100.setTransform(23.85,0);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#780092").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_101.setTransform(23.85,0);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#6D008F").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_102.setTransform(23.85,0);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#62008D").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_103.setTransform(23.85,0);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#57008A").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_104.setTransform(23.85,0);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#4D0088").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_105.setTransform(23.85,0);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#420086").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_106.setTransform(23.85,0);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#370083").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_107.setTransform(23.85,0);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#2C0081").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_108.setTransform(23.85,0);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#21007E").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_109.setTransform(23.85,0);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#16007C").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_110.setTransform(23.85,0);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#0B0079").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_111.setTransform(23.85,0);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#000077").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_112.setTransform(23.85,0);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#000776").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_113.setTransform(23.85,0);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#000F75").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_114.setTransform(23.85,0);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#001673").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_115.setTransform(23.85,0);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#001D72").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_116.setTransform(23.85,0);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#002471").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_117.setTransform(23.85,0);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#002C70").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_118.setTransform(23.85,0);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#00336F").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_119.setTransform(23.85,0);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#003A6D").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_120.setTransform(23.85,0);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#00426C").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_121.setTransform(23.85,0);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#00496B").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_122.setTransform(23.85,0);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#00506A").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_123.setTransform(23.85,0);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#005768").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_124.setTransform(23.85,0);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#005F67").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_125.setTransform(23.85,0);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#006666").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_126.setTransform(23.85,0);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#00625F").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_127.setTransform(23.85,0);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#005F57").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_128.setTransform(23.85,0);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#005B50").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_129.setTransform(23.85,0);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#005749").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_130.setTransform(23.85,0);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#005442").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_131.setTransform(23.85,0);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#00503A").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_132.setTransform(23.85,0);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#004D33").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_133.setTransform(23.85,0);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#00492C").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_134.setTransform(23.85,0);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#004524").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_135.setTransform(23.85,0);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#00421D").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_136.setTransform(23.85,0);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#003E16").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_137.setTransform(23.85,0);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#003A0F").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_138.setTransform(23.85,0);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#003707").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_139.setTransform(23.85,0);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#003300").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_140.setTransform(23.85,0);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#073600").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_141.setTransform(23.85,0);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#0E3900").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_142.setTransform(23.85,0);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#153C00").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_143.setTransform(23.85,0);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#1B3F00").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_144.setTransform(23.85,0);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#224200").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_145.setTransform(23.85,0);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#294500").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_146.setTransform(23.85,0);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#304800").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_147.setTransform(23.85,0);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#374B00").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_148.setTransform(23.85,0);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#3E4E00").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_149.setTransform(23.85,0);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#455100").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_150.setTransform(23.85,0);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#4B5400").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_151.setTransform(23.85,0);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#525700").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_152.setTransform(23.85,0);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#595A00").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_153.setTransform(23.85,0);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#605D00").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_154.setTransform(23.85,0);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#5F5600").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_155.setTransform(23.85,0);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#5E5000").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_156.setTransform(23.85,0);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#5D4900").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_157.setTransform(23.85,0);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#5C4200").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_158.setTransform(23.85,0);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#5B3C00").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_159.setTransform(23.85,0);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#5A3500").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_160.setTransform(23.85,0);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#592F00").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_161.setTransform(23.85,0);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#572800").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_162.setTransform(23.85,0);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#562100").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_163.setTransform(23.85,0);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#551B00").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_164.setTransform(23.85,0);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#541400").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_165.setTransform(23.85,0);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#530D00").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_166.setTransform(23.85,0);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#520700").s().p("AiiB3IDGncICbibIjiNmIibCbg");
	this.shape_167.setTransform(23.85,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_84}]}).to({state:[{t:this.shape_85}]},1).to({state:[{t:this.shape_86}]},1).to({state:[{t:this.shape_87}]},1).to({state:[{t:this.shape_88}]},1).to({state:[{t:this.shape_89}]},1).to({state:[{t:this.shape_90}]},1).to({state:[{t:this.shape_91}]},1).to({state:[{t:this.shape_92}]},1).to({state:[{t:this.shape_93}]},1).to({state:[{t:this.shape_94}]},1).to({state:[{t:this.shape_95}]},1).to({state:[{t:this.shape_96}]},1).to({state:[{t:this.shape_97}]},1).to({state:[{t:this.shape_98}]},1).to({state:[{t:this.shape_98}]},1).to({state:[{t:this.shape_99}]},1).to({state:[{t:this.shape_100}]},1).to({state:[{t:this.shape_101}]},1).to({state:[{t:this.shape_102}]},1).to({state:[{t:this.shape_103}]},1).to({state:[{t:this.shape_104}]},1).to({state:[{t:this.shape_105}]},1).to({state:[{t:this.shape_106}]},1).to({state:[{t:this.shape_107}]},1).to({state:[{t:this.shape_108}]},1).to({state:[{t:this.shape_109}]},1).to({state:[{t:this.shape_110}]},1).to({state:[{t:this.shape_111}]},1).to({state:[{t:this.shape_112}]},1).to({state:[{t:this.shape_112}]},1).to({state:[{t:this.shape_113}]},1).to({state:[{t:this.shape_114}]},1).to({state:[{t:this.shape_115}]},1).to({state:[{t:this.shape_116}]},1).to({state:[{t:this.shape_117}]},1).to({state:[{t:this.shape_118}]},1).to({state:[{t:this.shape_119}]},1).to({state:[{t:this.shape_120}]},1).to({state:[{t:this.shape_121}]},1).to({state:[{t:this.shape_122}]},1).to({state:[{t:this.shape_123}]},1).to({state:[{t:this.shape_124}]},1).to({state:[{t:this.shape_125}]},1).to({state:[{t:this.shape_126}]},1).to({state:[{t:this.shape_126}]},1).to({state:[{t:this.shape_127}]},1).to({state:[{t:this.shape_128}]},1).to({state:[{t:this.shape_129}]},1).to({state:[{t:this.shape_130}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_132}]},1).to({state:[{t:this.shape_133}]},1).to({state:[{t:this.shape_134}]},1).to({state:[{t:this.shape_135}]},1).to({state:[{t:this.shape_136}]},1).to({state:[{t:this.shape_137}]},1).to({state:[{t:this.shape_138}]},1).to({state:[{t:this.shape_139}]},1).to({state:[{t:this.shape_140}]},1).to({state:[{t:this.shape_140}]},1).to({state:[{t:this.shape_141}]},1).to({state:[{t:this.shape_142}]},1).to({state:[{t:this.shape_143}]},1).to({state:[{t:this.shape_144}]},1).to({state:[{t:this.shape_145}]},1).to({state:[{t:this.shape_146}]},1).to({state:[{t:this.shape_147}]},1).to({state:[{t:this.shape_148}]},1).to({state:[{t:this.shape_149}]},1).to({state:[{t:this.shape_150}]},1).to({state:[{t:this.shape_151}]},1).to({state:[{t:this.shape_152}]},1).to({state:[{t:this.shape_153}]},1).to({state:[{t:this.shape_154}]},1).to({state:[{t:this.shape_154}]},1).to({state:[{t:this.shape_155}]},1).to({state:[{t:this.shape_156}]},1).to({state:[{t:this.shape_157}]},1).to({state:[{t:this.shape_158}]},1).to({state:[{t:this.shape_159}]},1).to({state:[{t:this.shape_160}]},1).to({state:[{t:this.shape_161}]},1).to({state:[{t:this.shape_162}]},1).to({state:[{t:this.shape_163}]},1).to({state:[{t:this.shape_164}]},1).to({state:[{t:this.shape_165}]},1).to({state:[{t:this.shape_166}]},1).to({state:[{t:this.shape_167}]},1).to({state:[{t:this.shape_84}]},1).wait(1));

	// C_3
	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#FF0000").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_168.setTransform(0,-40.225);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#FF0F12").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_169.setTransform(0,-40.225);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#FF1D24").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_170.setTransform(0,-40.225);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#FF2C37").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_171.setTransform(0,-40.225);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#FF3A49").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_172.setTransform(0,-40.225);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#FF495B").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_173.setTransform(0,-40.225);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#FF576D").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_174.setTransform(0,-40.225);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#FF6680").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_175.setTransform(0,-40.225);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#FF7592").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_176.setTransform(0,-40.225);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#FF83A4").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_177.setTransform(0,-40.225);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#FF92B6").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_178.setTransform(0,-40.225);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#FFA0C8").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_179.setTransform(0,-40.225);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#FFAFDB").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_180.setTransform(0,-40.225);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#FFBDED").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_181.setTransform(0,-40.225);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#FFCCFF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_182.setTransform(0,-40.225);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#F8C8FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_183.setTransform(0,-40.225);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#F0C5FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_184.setTransform(0,-40.225);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#E9C1FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_185.setTransform(0,-40.225);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#E2BDFF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_186.setTransform(0,-40.225);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#DBBAFF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_187.setTransform(0,-40.225);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#D3B6FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_188.setTransform(0,-40.225);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#CCB3FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_189.setTransform(0,-40.225);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#C5AFFF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_190.setTransform(0,-40.225);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#BDABFF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_191.setTransform(0,-40.225);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#B6A8FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_192.setTransform(0,-40.225);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#AFA4FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_193.setTransform(0,-40.225);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#A8A0FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_194.setTransform(0,-40.225);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#A09DFF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_195.setTransform(0,-40.225);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#9999FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_196.setTransform(0,-40.225);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#8EA0FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_197.setTransform(0,-40.225);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#83A8FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_198.setTransform(0,-40.225);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#78AFFF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_199.setTransform(0,-40.225);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#6DB6FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_200.setTransform(0,-40.225);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#62BDFF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_201.setTransform(0,-40.225);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#57C5FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_202.setTransform(0,-40.225);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#4DCCFF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_203.setTransform(0,-40.225);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#42D3FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_204.setTransform(0,-40.225);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#37DBFF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_205.setTransform(0,-40.225);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#2CE2FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_206.setTransform(0,-40.225);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#21E9FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_207.setTransform(0,-40.225);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#16F0FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_208.setTransform(0,-40.225);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#0BF8FF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_209.setTransform(0,-40.225);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#00FFFF").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_210.setTransform(0,-40.225);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#00FAED").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_211.setTransform(0,-40.225);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#00F5DB").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_212.setTransform(0,-40.225);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#00F0C8").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_213.setTransform(0,-40.225);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#00EAB6").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_214.setTransform(0,-40.225);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#00E5A4").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_215.setTransform(0,-40.225);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#00E092").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_216.setTransform(0,-40.225);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#00DB80").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_217.setTransform(0,-40.225);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#00D66D").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_218.setTransform(0,-40.225);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#00D15B").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_219.setTransform(0,-40.225);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#00CC49").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_220.setTransform(0,-40.225);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#00C637").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_221.setTransform(0,-40.225);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#00C124").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_222.setTransform(0,-40.225);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f("#00BC12").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_223.setTransform(0,-40.225);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#00B700").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_224.setTransform(0,-40.225);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#12BC00").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_225.setTransform(0,-40.225);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#24C100").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_226.setTransform(0,-40.225);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#37C600").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_227.setTransform(0,-40.225);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#49CC00").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_228.setTransform(0,-40.225);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#5BD100").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_229.setTransform(0,-40.225);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#6DD600").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_230.setTransform(0,-40.225);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#80DB00").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_231.setTransform(0,-40.225);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#92E000").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_232.setTransform(0,-40.225);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#A4E500").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_233.setTransform(0,-40.225);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f("#B6EA00").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_234.setTransform(0,-40.225);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#C8F000").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_235.setTransform(0,-40.225);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f("#DBF500").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_236.setTransform(0,-40.225);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#EDFA00").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_237.setTransform(0,-40.225);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#FFFF00").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_238.setTransform(0,-40.225);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#FFED00").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_239.setTransform(0,-40.225);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#FFDB00").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_240.setTransform(0,-40.225);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#FFC800").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_241.setTransform(0,-40.225);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#FFB600").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_242.setTransform(0,-40.225);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#FFA400").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_243.setTransform(0,-40.225);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#FF9200").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_244.setTransform(0,-40.225);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#FF8000").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_245.setTransform(0,-40.225);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#FF6D00").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_246.setTransform(0,-40.225);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#FF5B00").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_247.setTransform(0,-40.225);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f("#FF4900").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_248.setTransform(0,-40.225);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#FF3700").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_249.setTransform(0,-40.225);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f("#FF2400").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_250.setTransform(0,-40.225);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#FF1200").s().p("AmsAsICbiaIK+AAIiJDdg");
	this.shape_251.setTransform(0,-40.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_168}]}).to({state:[{t:this.shape_169}]},1).to({state:[{t:this.shape_170}]},1).to({state:[{t:this.shape_171}]},1).to({state:[{t:this.shape_172}]},1).to({state:[{t:this.shape_173}]},1).to({state:[{t:this.shape_174}]},1).to({state:[{t:this.shape_175}]},1).to({state:[{t:this.shape_176}]},1).to({state:[{t:this.shape_177}]},1).to({state:[{t:this.shape_178}]},1).to({state:[{t:this.shape_179}]},1).to({state:[{t:this.shape_180}]},1).to({state:[{t:this.shape_181}]},1).to({state:[{t:this.shape_182}]},1).to({state:[{t:this.shape_182}]},1).to({state:[{t:this.shape_183}]},1).to({state:[{t:this.shape_184}]},1).to({state:[{t:this.shape_185}]},1).to({state:[{t:this.shape_186}]},1).to({state:[{t:this.shape_187}]},1).to({state:[{t:this.shape_188}]},1).to({state:[{t:this.shape_189}]},1).to({state:[{t:this.shape_190}]},1).to({state:[{t:this.shape_191}]},1).to({state:[{t:this.shape_192}]},1).to({state:[{t:this.shape_193}]},1).to({state:[{t:this.shape_194}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_196}]},1).to({state:[{t:this.shape_196}]},1).to({state:[{t:this.shape_197}]},1).to({state:[{t:this.shape_198}]},1).to({state:[{t:this.shape_199}]},1).to({state:[{t:this.shape_200}]},1).to({state:[{t:this.shape_201}]},1).to({state:[{t:this.shape_202}]},1).to({state:[{t:this.shape_203}]},1).to({state:[{t:this.shape_204}]},1).to({state:[{t:this.shape_205}]},1).to({state:[{t:this.shape_206}]},1).to({state:[{t:this.shape_207}]},1).to({state:[{t:this.shape_208}]},1).to({state:[{t:this.shape_209}]},1).to({state:[{t:this.shape_210}]},1).to({state:[{t:this.shape_210}]},1).to({state:[{t:this.shape_211}]},1).to({state:[{t:this.shape_212}]},1).to({state:[{t:this.shape_213}]},1).to({state:[{t:this.shape_214}]},1).to({state:[{t:this.shape_215}]},1).to({state:[{t:this.shape_216}]},1).to({state:[{t:this.shape_217}]},1).to({state:[{t:this.shape_218}]},1).to({state:[{t:this.shape_219}]},1).to({state:[{t:this.shape_220}]},1).to({state:[{t:this.shape_221}]},1).to({state:[{t:this.shape_222}]},1).to({state:[{t:this.shape_223}]},1).to({state:[{t:this.shape_224}]},1).to({state:[{t:this.shape_224}]},1).to({state:[{t:this.shape_225}]},1).to({state:[{t:this.shape_226}]},1).to({state:[{t:this.shape_227}]},1).to({state:[{t:this.shape_228}]},1).to({state:[{t:this.shape_229}]},1).to({state:[{t:this.shape_230}]},1).to({state:[{t:this.shape_231}]},1).to({state:[{t:this.shape_232}]},1).to({state:[{t:this.shape_233}]},1).to({state:[{t:this.shape_234}]},1).to({state:[{t:this.shape_235}]},1).to({state:[{t:this.shape_236}]},1).to({state:[{t:this.shape_237}]},1).to({state:[{t:this.shape_238}]},1).to({state:[{t:this.shape_238}]},1).to({state:[{t:this.shape_239}]},1).to({state:[{t:this.shape_240}]},1).to({state:[{t:this.shape_241}]},1).to({state:[{t:this.shape_242}]},1).to({state:[{t:this.shape_243}]},1).to({state:[{t:this.shape_244}]},1).to({state:[{t:this.shape_245}]},1).to({state:[{t:this.shape_246}]},1).to({state:[{t:this.shape_247}]},1).to({state:[{t:this.shape_248}]},1).to({state:[{t:this.shape_249}]},1).to({state:[{t:this.shape_250}]},1).to({state:[{t:this.shape_251}]},1).to({state:[{t:this.shape_168}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-42.9,-51.3,85.8,102.6);


(lib.Boot_Button = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AlxPWIiQmBImBGBImR3bIHQnQIUBAAIjFKaIQbNBInRHQg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Boot_Button, new cjs.Rectangle(-130,-98.1,260,196.3), null);


(lib.Body = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// C_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF00FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape.setTransform(-11.65,11.625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#ED00FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_1.setTransform(-11.65,11.625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#DB00FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_2.setTransform(-11.65,11.625);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#C800FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_3.setTransform(-11.65,11.625);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#B600FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_4.setTransform(-11.65,11.625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#A400FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_5.setTransform(-11.65,11.625);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#9200FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_6.setTransform(-11.65,11.625);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#8000FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_7.setTransform(-11.65,11.625);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#6D00FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_8.setTransform(-11.65,11.625);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#5B00FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_9.setTransform(-11.65,11.625);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#4900FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_10.setTransform(-11.65,11.625);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#3700FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_11.setTransform(-11.65,11.625);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#2400FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_12.setTransform(-11.65,11.625);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#1200FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_13.setTransform(-11.65,11.625);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#0000FF").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_14.setTransform(-11.65,11.625);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#000DF9").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_15.setTransform(-11.65,11.625);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#001AF3").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_16.setTransform(-11.65,11.625);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#0027EC").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_17.setTransform(-11.65,11.625);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#0034E6").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_18.setTransform(-11.65,11.625);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#0041E0").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_19.setTransform(-11.65,11.625);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#004EDA").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_20.setTransform(-11.65,11.625);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#005BD4").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_21.setTransform(-11.65,11.625);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#0067CD").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_22.setTransform(-11.65,11.625);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#0074C7").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_23.setTransform(-11.65,11.625);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#0081C1").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_24.setTransform(-11.65,11.625);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#008EBB").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_25.setTransform(-11.65,11.625);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#009BB4").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_26.setTransform(-11.65,11.625);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#00A8AE").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_27.setTransform(-11.65,11.625);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#00B5A8").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_28.setTransform(-11.65,11.625);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#00AF9C").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_29.setTransform(-11.65,11.625);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#00AA90").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_30.setTransform(-11.65,11.625);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#00A484").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_31.setTransform(-11.65,11.625);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#009E78").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_32.setTransform(-11.65,11.625);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#00996C").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_33.setTransform(-11.65,11.625);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#009360").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_34.setTransform(-11.65,11.625);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#008E54").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_35.setTransform(-11.65,11.625);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#008848").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_36.setTransform(-11.65,11.625);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#00823C").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_37.setTransform(-11.65,11.625);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#007D30").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_38.setTransform(-11.65,11.625);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#007724").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_39.setTransform(-11.65,11.625);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#007118").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_40.setTransform(-11.65,11.625);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#006C0C").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_41.setTransform(-11.65,11.625);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#006600").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_42.setTransform(-11.65,11.625);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#0D6B00").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_43.setTransform(-11.65,11.625);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#1A7100").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_44.setTransform(-11.65,11.625);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#277600").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_45.setTransform(-11.65,11.625);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#347C00").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_46.setTransform(-11.65,11.625);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#418100").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_47.setTransform(-11.65,11.625);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#4E8700").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_48.setTransform(-11.65,11.625);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#5C8C00").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_49.setTransform(-11.65,11.625);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#699100").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_50.setTransform(-11.65,11.625);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#769700").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_51.setTransform(-11.65,11.625);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#839C00").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_52.setTransform(-11.65,11.625);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#90A200").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_53.setTransform(-11.65,11.625);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#9DA700").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_54.setTransform(-11.65,11.625);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#AAAD00").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_55.setTransform(-11.65,11.625);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#B7B200").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_56.setTransform(-11.65,11.625);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#B5A500").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_57.setTransform(-11.65,11.625);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#B39900").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_58.setTransform(-11.65,11.625);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#B18C00").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_59.setTransform(-11.65,11.625);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#AE7F00").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_60.setTransform(-11.65,11.625);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#AC7200").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_61.setTransform(-11.65,11.625);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#AA6600").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_62.setTransform(-11.65,11.625);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#A85900").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_63.setTransform(-11.65,11.625);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#A64C00").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_64.setTransform(-11.65,11.625);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#A44000").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_65.setTransform(-11.65,11.625);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#A23300").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_66.setTransform(-11.65,11.625);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#9F2600").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_67.setTransform(-11.65,11.625);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#9D1900").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_68.setTransform(-11.65,11.625);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#9B0D00").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_69.setTransform(-11.65,11.625);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#990000").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_70.setTransform(-11.65,11.625);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#A00012").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_71.setTransform(-11.65,11.625);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#A80024").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_72.setTransform(-11.65,11.625);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#AF0037").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_73.setTransform(-11.65,11.625);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#B60049").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_74.setTransform(-11.65,11.625);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#BD005B").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_75.setTransform(-11.65,11.625);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#C5006D").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_76.setTransform(-11.65,11.625);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#CC0080").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_77.setTransform(-11.65,11.625);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#D30092").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_78.setTransform(-11.65,11.625);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#DB00A4").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_79.setTransform(-11.65,11.625);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#E200B6").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_80.setTransform(-11.65,11.625);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#E900C8").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_81.setTransform(-11.65,11.625);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#F000DB").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_82.setTransform(-11.65,11.625);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#F800ED").s().p("AxBVpIJkr3IMgDxIAAEjIDpg8MgLjghvIT5lDIAAMyIupj0MALxAiTg");
	this.shape_83.setTransform(-11.65,11.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_34}]},1).to({state:[{t:this.shape_35}]},1).to({state:[{t:this.shape_36}]},1).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).to({state:[{t:this.shape_39}]},1).to({state:[{t:this.shape_40}]},1).to({state:[{t:this.shape_41}]},1).to({state:[{t:this.shape_42}]},1).to({state:[{t:this.shape_42}]},1).to({state:[{t:this.shape_43}]},1).to({state:[{t:this.shape_44}]},1).to({state:[{t:this.shape_45}]},1).to({state:[{t:this.shape_46}]},1).to({state:[{t:this.shape_47}]},1).to({state:[{t:this.shape_48}]},1).to({state:[{t:this.shape_49}]},1).to({state:[{t:this.shape_50}]},1).to({state:[{t:this.shape_51}]},1).to({state:[{t:this.shape_52}]},1).to({state:[{t:this.shape_53}]},1).to({state:[{t:this.shape_54}]},1).to({state:[{t:this.shape_55}]},1).to({state:[{t:this.shape_56}]},1).to({state:[{t:this.shape_56}]},1).to({state:[{t:this.shape_57}]},1).to({state:[{t:this.shape_58}]},1).to({state:[{t:this.shape_59}]},1).to({state:[{t:this.shape_60}]},1).to({state:[{t:this.shape_61}]},1).to({state:[{t:this.shape_62}]},1).to({state:[{t:this.shape_63}]},1).to({state:[{t:this.shape_64}]},1).to({state:[{t:this.shape_65}]},1).to({state:[{t:this.shape_66}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_68}]},1).to({state:[{t:this.shape_69}]},1).to({state:[{t:this.shape_70}]},1).to({state:[{t:this.shape_70}]},1).to({state:[{t:this.shape_71}]},1).to({state:[{t:this.shape_72}]},1).to({state:[{t:this.shape_73}]},1).to({state:[{t:this.shape_74}]},1).to({state:[{t:this.shape_75}]},1).to({state:[{t:this.shape_76}]},1).to({state:[{t:this.shape_77}]},1).to({state:[{t:this.shape_78}]},1).to({state:[{t:this.shape_79}]},1).to({state:[{t:this.shape_80}]},1).to({state:[{t:this.shape_81}]},1).to({state:[{t:this.shape_82}]},1).to({state:[{t:this.shape_83}]},1).to({state:[{t:this.shape}]},1).wait(1));

	// C_2
	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#990099").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_84.setTransform(55.975,0.025);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#8E0097").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_85.setTransform(55.975,0.025);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#830094").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_86.setTransform(55.975,0.025);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#780092").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_87.setTransform(55.975,0.025);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#6D008F").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_88.setTransform(55.975,0.025);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#62008D").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_89.setTransform(55.975,0.025);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#57008A").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_90.setTransform(55.975,0.025);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#4D0088").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_91.setTransform(55.975,0.025);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#420086").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_92.setTransform(55.975,0.025);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#370083").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_93.setTransform(55.975,0.025);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#2C0081").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_94.setTransform(55.975,0.025);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#21007E").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_95.setTransform(55.975,0.025);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#16007C").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_96.setTransform(55.975,0.025);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#0B0079").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_97.setTransform(55.975,0.025);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#000077").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_98.setTransform(55.975,0.025);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#000776").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_99.setTransform(55.975,0.025);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#000F75").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_100.setTransform(55.975,0.025);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#001673").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_101.setTransform(55.975,0.025);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#001D72").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_102.setTransform(55.975,0.025);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#002471").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_103.setTransform(55.975,0.025);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#002C70").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_104.setTransform(55.975,0.025);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#00336F").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_105.setTransform(55.975,0.025);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#003A6D").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_106.setTransform(55.975,0.025);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#00426C").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_107.setTransform(55.975,0.025);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#00496B").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_108.setTransform(55.975,0.025);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#00506A").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_109.setTransform(55.975,0.025);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#005768").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_110.setTransform(55.975,0.025);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#005F67").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_111.setTransform(55.975,0.025);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#006666").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_112.setTransform(55.975,0.025);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#00625F").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_113.setTransform(55.975,0.025);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#005F57").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_114.setTransform(55.975,0.025);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#005B50").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_115.setTransform(55.975,0.025);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#005749").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_116.setTransform(55.975,0.025);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#005442").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_117.setTransform(55.975,0.025);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#00503A").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_118.setTransform(55.975,0.025);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#004D33").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_119.setTransform(55.975,0.025);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#00492C").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_120.setTransform(55.975,0.025);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#004524").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_121.setTransform(55.975,0.025);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#00421D").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_122.setTransform(55.975,0.025);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#003E16").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_123.setTransform(55.975,0.025);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#003A0F").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_124.setTransform(55.975,0.025);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#003707").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_125.setTransform(55.975,0.025);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#003300").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_126.setTransform(55.975,0.025);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#073600").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_127.setTransform(55.975,0.025);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#0E3900").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_128.setTransform(55.975,0.025);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#153C00").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_129.setTransform(55.975,0.025);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#1B3F00").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_130.setTransform(55.975,0.025);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#224200").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_131.setTransform(55.975,0.025);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#294500").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_132.setTransform(55.975,0.025);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#304800").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_133.setTransform(55.975,0.025);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#374B00").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_134.setTransform(55.975,0.025);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#3E4E00").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_135.setTransform(55.975,0.025);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#455100").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_136.setTransform(55.975,0.025);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#4B5400").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_137.setTransform(55.975,0.025);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#525700").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_138.setTransform(55.975,0.025);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#595A00").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_139.setTransform(55.975,0.025);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#605D00").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_140.setTransform(55.975,0.025);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#5F5600").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_141.setTransform(55.975,0.025);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#5E5000").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_142.setTransform(55.975,0.025);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#5D4900").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_143.setTransform(55.975,0.025);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#5C4200").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_144.setTransform(55.975,0.025);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#5B3C00").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_145.setTransform(55.975,0.025);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#5A3500").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_146.setTransform(55.975,0.025);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#592F00").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_147.setTransform(55.975,0.025);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#572800").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_148.setTransform(55.975,0.025);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#562100").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_149.setTransform(55.975,0.025);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#551B00").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_150.setTransform(55.975,0.025);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#541400").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_151.setTransform(55.975,0.025);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#530D00").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_152.setTransform(55.975,0.025);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#520700").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_153.setTransform(55.975,0.025);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#510000").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_154.setTransform(55.975,0.025);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#56000B").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_155.setTransform(55.975,0.025);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#5B0016").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_156.setTransform(55.975,0.025);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#600021").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_157.setTransform(55.975,0.025);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#66002C").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_158.setTransform(55.975,0.025);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#6B0037").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_159.setTransform(55.975,0.025);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#700042").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_160.setTransform(55.975,0.025);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#75004D").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_161.setTransform(55.975,0.025);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#7A0057").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_162.setTransform(55.975,0.025);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#7F0062").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_163.setTransform(55.975,0.025);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#84006D").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_164.setTransform(55.975,0.025);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#8A0078").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_165.setTransform(55.975,0.025);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#8F0083").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_166.setTransform(55.975,0.025);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#94008E").s().p("AqFr2IFjinMALwAiSIjoDogAmOSCIAuirIDpjnIAAEhIjpDpgAEqsSIB0niIDojoIAAMyIjoDog");
	this.shape_167.setTransform(55.975,0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_84}]}).to({state:[{t:this.shape_85}]},1).to({state:[{t:this.shape_86}]},1).to({state:[{t:this.shape_87}]},1).to({state:[{t:this.shape_88}]},1).to({state:[{t:this.shape_89}]},1).to({state:[{t:this.shape_90}]},1).to({state:[{t:this.shape_91}]},1).to({state:[{t:this.shape_92}]},1).to({state:[{t:this.shape_93}]},1).to({state:[{t:this.shape_94}]},1).to({state:[{t:this.shape_95}]},1).to({state:[{t:this.shape_96}]},1).to({state:[{t:this.shape_97}]},1).to({state:[{t:this.shape_98}]},1).to({state:[{t:this.shape_98}]},1).to({state:[{t:this.shape_99}]},1).to({state:[{t:this.shape_100}]},1).to({state:[{t:this.shape_101}]},1).to({state:[{t:this.shape_102}]},1).to({state:[{t:this.shape_103}]},1).to({state:[{t:this.shape_104}]},1).to({state:[{t:this.shape_105}]},1).to({state:[{t:this.shape_106}]},1).to({state:[{t:this.shape_107}]},1).to({state:[{t:this.shape_108}]},1).to({state:[{t:this.shape_109}]},1).to({state:[{t:this.shape_110}]},1).to({state:[{t:this.shape_111}]},1).to({state:[{t:this.shape_112}]},1).to({state:[{t:this.shape_112}]},1).to({state:[{t:this.shape_113}]},1).to({state:[{t:this.shape_114}]},1).to({state:[{t:this.shape_115}]},1).to({state:[{t:this.shape_116}]},1).to({state:[{t:this.shape_117}]},1).to({state:[{t:this.shape_118}]},1).to({state:[{t:this.shape_119}]},1).to({state:[{t:this.shape_120}]},1).to({state:[{t:this.shape_121}]},1).to({state:[{t:this.shape_122}]},1).to({state:[{t:this.shape_123}]},1).to({state:[{t:this.shape_124}]},1).to({state:[{t:this.shape_125}]},1).to({state:[{t:this.shape_126}]},1).to({state:[{t:this.shape_126}]},1).to({state:[{t:this.shape_127}]},1).to({state:[{t:this.shape_128}]},1).to({state:[{t:this.shape_129}]},1).to({state:[{t:this.shape_130}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_132}]},1).to({state:[{t:this.shape_133}]},1).to({state:[{t:this.shape_134}]},1).to({state:[{t:this.shape_135}]},1).to({state:[{t:this.shape_136}]},1).to({state:[{t:this.shape_137}]},1).to({state:[{t:this.shape_138}]},1).to({state:[{t:this.shape_139}]},1).to({state:[{t:this.shape_140}]},1).to({state:[{t:this.shape_140}]},1).to({state:[{t:this.shape_141}]},1).to({state:[{t:this.shape_142}]},1).to({state:[{t:this.shape_143}]},1).to({state:[{t:this.shape_144}]},1).to({state:[{t:this.shape_145}]},1).to({state:[{t:this.shape_146}]},1).to({state:[{t:this.shape_147}]},1).to({state:[{t:this.shape_148}]},1).to({state:[{t:this.shape_149}]},1).to({state:[{t:this.shape_150}]},1).to({state:[{t:this.shape_151}]},1).to({state:[{t:this.shape_152}]},1).to({state:[{t:this.shape_153}]},1).to({state:[{t:this.shape_154}]},1).to({state:[{t:this.shape_154}]},1).to({state:[{t:this.shape_155}]},1).to({state:[{t:this.shape_156}]},1).to({state:[{t:this.shape_157}]},1).to({state:[{t:this.shape_158}]},1).to({state:[{t:this.shape_159}]},1).to({state:[{t:this.shape_160}]},1).to({state:[{t:this.shape_161}]},1).to({state:[{t:this.shape_162}]},1).to({state:[{t:this.shape_163}]},1).to({state:[{t:this.shape_164}]},1).to({state:[{t:this.shape_165}]},1).to({state:[{t:this.shape_166}]},1).to({state:[{t:this.shape_167}]},1).to({state:[{t:this.shape_84}]},1).wait(1));

	// C_3
	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#FFCCFF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_168.setTransform(30.6,-11.3);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#F8C8FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_169.setTransform(30.6,-11.3);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#F0C5FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_170.setTransform(30.6,-11.3);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#E9C1FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_171.setTransform(30.6,-11.3);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#E2BDFF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_172.setTransform(30.6,-11.3);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#DBBAFF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_173.setTransform(30.6,-11.3);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#D3B6FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_174.setTransform(30.6,-11.3);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#CCB3FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_175.setTransform(30.6,-11.3);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#C5AFFF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_176.setTransform(30.6,-11.3);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#BDABFF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_177.setTransform(30.6,-11.3);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#B6A8FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_178.setTransform(30.6,-11.3);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#AFA4FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_179.setTransform(30.6,-11.3);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#A8A0FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_180.setTransform(30.6,-11.3);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#A09DFF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_181.setTransform(30.6,-11.3);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#9999FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_182.setTransform(30.6,-11.3);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#8EA0FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_183.setTransform(30.6,-11.3);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#83A8FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_184.setTransform(30.6,-11.3);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#78AFFF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_185.setTransform(30.6,-11.3);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#6DB6FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_186.setTransform(30.6,-11.3);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#62BDFF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_187.setTransform(30.6,-11.3);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#57C5FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_188.setTransform(30.6,-11.3);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#4DCCFF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_189.setTransform(30.6,-11.3);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#42D3FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_190.setTransform(30.6,-11.3);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#37DBFF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_191.setTransform(30.6,-11.3);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#2CE2FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_192.setTransform(30.6,-11.3);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#21E9FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_193.setTransform(30.6,-11.3);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#16F0FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_194.setTransform(30.6,-11.3);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#0BF8FF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_195.setTransform(30.6,-11.3);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#00FFFF").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_196.setTransform(30.6,-11.3);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#00FAED").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_197.setTransform(30.6,-11.3);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#00F5DB").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_198.setTransform(30.6,-11.3);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#00F0C8").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_199.setTransform(30.6,-11.3);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#00EAB6").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_200.setTransform(30.6,-11.3);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#00E5A4").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_201.setTransform(30.6,-11.3);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#00E092").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_202.setTransform(30.6,-11.3);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#00DB80").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_203.setTransform(30.6,-11.3);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#00D66D").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_204.setTransform(30.6,-11.3);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#00D15B").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_205.setTransform(30.6,-11.3);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#00CC49").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_206.setTransform(30.6,-11.3);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#00C637").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_207.setTransform(30.6,-11.3);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#00C124").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_208.setTransform(30.6,-11.3);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#00BC12").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_209.setTransform(30.6,-11.3);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#00B700").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_210.setTransform(30.6,-11.3);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#12BC00").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_211.setTransform(30.6,-11.3);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#24C100").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_212.setTransform(30.6,-11.3);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#37C600").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_213.setTransform(30.6,-11.3);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#49CC00").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_214.setTransform(30.6,-11.3);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#5BD100").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_215.setTransform(30.6,-11.3);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#6DD600").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_216.setTransform(30.6,-11.3);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#80DB00").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_217.setTransform(30.6,-11.3);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#92E000").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_218.setTransform(30.6,-11.3);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#A4E500").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_219.setTransform(30.6,-11.3);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#B6EA00").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_220.setTransform(30.6,-11.3);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#C8F000").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_221.setTransform(30.6,-11.3);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#DBF500").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_222.setTransform(30.6,-11.3);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f("#EDFA00").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_223.setTransform(30.6,-11.3);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#FFFF00").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_224.setTransform(30.6,-11.3);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#FFED00").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_225.setTransform(30.6,-11.3);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#FFDB00").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_226.setTransform(30.6,-11.3);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#FFC800").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_227.setTransform(30.6,-11.3);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#FFB600").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_228.setTransform(30.6,-11.3);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#FFA400").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_229.setTransform(30.6,-11.3);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#FF9200").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_230.setTransform(30.6,-11.3);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#FF8000").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_231.setTransform(30.6,-11.3);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#FF6D00").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_232.setTransform(30.6,-11.3);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#FF5B00").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_233.setTransform(30.6,-11.3);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f("#FF4900").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_234.setTransform(30.6,-11.3);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#FF3700").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_235.setTransform(30.6,-11.3);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f("#FF2400").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_236.setTransform(30.6,-11.3);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#FF1200").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_237.setTransform(30.6,-11.3);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#FF0000").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_238.setTransform(30.6,-11.3);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#FF0F12").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_239.setTransform(30.6,-11.3);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#FF1D24").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_240.setTransform(30.6,-11.3);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#FF2C37").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_241.setTransform(30.6,-11.3);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#FF3A49").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_242.setTransform(30.6,-11.3);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#FF495B").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_243.setTransform(30.6,-11.3);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#FF576D").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_244.setTransform(30.6,-11.3);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#FF6680").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_245.setTransform(30.6,-11.3);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#FF7592").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_246.setTransform(30.6,-11.3);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#FF83A4").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_247.setTransform(30.6,-11.3);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f("#FF92B6").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_248.setTransform(30.6,-11.3);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#FFA0C8").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_249.setTransform(30.6,-11.3);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f("#FFAFDB").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_250.setTransform(30.6,-11.3);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#FFBDED").s().p("AhiVrIC+kVIESgOIjZEjgAuDNYIDojpIMgDyIjSErgAl1woIT5lCIi4FLI0qDfg");
	this.shape_251.setTransform(30.6,-11.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_168}]}).to({state:[{t:this.shape_169}]},1).to({state:[{t:this.shape_170}]},1).to({state:[{t:this.shape_171}]},1).to({state:[{t:this.shape_172}]},1).to({state:[{t:this.shape_173}]},1).to({state:[{t:this.shape_174}]},1).to({state:[{t:this.shape_175}]},1).to({state:[{t:this.shape_176}]},1).to({state:[{t:this.shape_177}]},1).to({state:[{t:this.shape_178}]},1).to({state:[{t:this.shape_179}]},1).to({state:[{t:this.shape_180}]},1).to({state:[{t:this.shape_181}]},1).to({state:[{t:this.shape_182}]},1).to({state:[{t:this.shape_182}]},1).to({state:[{t:this.shape_183}]},1).to({state:[{t:this.shape_184}]},1).to({state:[{t:this.shape_185}]},1).to({state:[{t:this.shape_186}]},1).to({state:[{t:this.shape_187}]},1).to({state:[{t:this.shape_188}]},1).to({state:[{t:this.shape_189}]},1).to({state:[{t:this.shape_190}]},1).to({state:[{t:this.shape_191}]},1).to({state:[{t:this.shape_192}]},1).to({state:[{t:this.shape_193}]},1).to({state:[{t:this.shape_194}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_196}]},1).to({state:[{t:this.shape_196}]},1).to({state:[{t:this.shape_197}]},1).to({state:[{t:this.shape_198}]},1).to({state:[{t:this.shape_199}]},1).to({state:[{t:this.shape_200}]},1).to({state:[{t:this.shape_201}]},1).to({state:[{t:this.shape_202}]},1).to({state:[{t:this.shape_203}]},1).to({state:[{t:this.shape_204}]},1).to({state:[{t:this.shape_205}]},1).to({state:[{t:this.shape_206}]},1).to({state:[{t:this.shape_207}]},1).to({state:[{t:this.shape_208}]},1).to({state:[{t:this.shape_209}]},1).to({state:[{t:this.shape_210}]},1).to({state:[{t:this.shape_210}]},1).to({state:[{t:this.shape_211}]},1).to({state:[{t:this.shape_212}]},1).to({state:[{t:this.shape_213}]},1).to({state:[{t:this.shape_214}]},1).to({state:[{t:this.shape_215}]},1).to({state:[{t:this.shape_216}]},1).to({state:[{t:this.shape_217}]},1).to({state:[{t:this.shape_218}]},1).to({state:[{t:this.shape_219}]},1).to({state:[{t:this.shape_220}]},1).to({state:[{t:this.shape_221}]},1).to({state:[{t:this.shape_222}]},1).to({state:[{t:this.shape_223}]},1).to({state:[{t:this.shape_224}]},1).to({state:[{t:this.shape_224}]},1).to({state:[{t:this.shape_225}]},1).to({state:[{t:this.shape_226}]},1).to({state:[{t:this.shape_227}]},1).to({state:[{t:this.shape_228}]},1).to({state:[{t:this.shape_229}]},1).to({state:[{t:this.shape_230}]},1).to({state:[{t:this.shape_231}]},1).to({state:[{t:this.shape_232}]},1).to({state:[{t:this.shape_233}]},1).to({state:[{t:this.shape_234}]},1).to({state:[{t:this.shape_235}]},1).to({state:[{t:this.shape_236}]},1).to({state:[{t:this.shape_237}]},1).to({state:[{t:this.shape_238}]},1).to({state:[{t:this.shape_238}]},1).to({state:[{t:this.shape_239}]},1).to({state:[{t:this.shape_240}]},1).to({state:[{t:this.shape_241}]},1).to({state:[{t:this.shape_242}]},1).to({state:[{t:this.shape_243}]},1).to({state:[{t:this.shape_244}]},1).to({state:[{t:this.shape_245}]},1).to({state:[{t:this.shape_246}]},1).to({state:[{t:this.shape_247}]},1).to({state:[{t:this.shape_248}]},1).to({state:[{t:this.shape_249}]},1).to({state:[{t:this.shape_250}]},1).to({state:[{t:this.shape_251}]},1).to({state:[{t:this.shape_168}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-120.7,-150,241.3,300.1);


(lib.Beak = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// C_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AjonZIE0AAICdDfInRLUg");
	this.shape.setTransform(6.4,37.45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(90));

	// C_2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AiCAAIIGoFIn3MQIkQD6g");
	this.shape_1.setTransform(21.9,33.15);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(90));

	// C_3
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#666666").s().p("AjoADIE0k0ICdDeIk1GGg");
	this.shape_2.setTransform(37.375,-10.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(90));

	// C_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#0000FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_3.setTransform(-23.325,-13.525);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000DF9").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_4.setTransform(-23.325,-13.525);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#001AF3").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_5.setTransform(-23.325,-13.525);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#0027EC").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_6.setTransform(-23.325,-13.525);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#0034E6").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_7.setTransform(-23.325,-13.525);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#0041E0").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_8.setTransform(-23.325,-13.525);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#004EDA").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_9.setTransform(-23.325,-13.525);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#005BD4").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_10.setTransform(-23.325,-13.525);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#0067CD").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_11.setTransform(-23.325,-13.525);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#0074C7").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_12.setTransform(-23.325,-13.525);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#0081C1").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_13.setTransform(-23.325,-13.525);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#008EBB").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_14.setTransform(-23.325,-13.525);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#009BB4").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_15.setTransform(-23.325,-13.525);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#00A8AE").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_16.setTransform(-23.325,-13.525);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#00B5A8").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_17.setTransform(-23.325,-13.525);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#00AF9C").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_18.setTransform(-23.325,-13.525);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#00AA90").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_19.setTransform(-23.325,-13.525);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#00A484").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_20.setTransform(-23.325,-13.525);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#009E78").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_21.setTransform(-23.325,-13.525);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#00996C").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_22.setTransform(-23.325,-13.525);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#009360").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_23.setTransform(-23.325,-13.525);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#008E54").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_24.setTransform(-23.325,-13.525);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#008848").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_25.setTransform(-23.325,-13.525);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#00823C").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_26.setTransform(-23.325,-13.525);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#007D30").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_27.setTransform(-23.325,-13.525);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#007724").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_28.setTransform(-23.325,-13.525);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#007118").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_29.setTransform(-23.325,-13.525);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#006C0C").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_30.setTransform(-23.325,-13.525);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#006600").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_31.setTransform(-23.325,-13.525);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#0D6B00").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_32.setTransform(-23.325,-13.525);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#1A7100").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_33.setTransform(-23.325,-13.525);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#277600").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_34.setTransform(-23.325,-13.525);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#347C00").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_35.setTransform(-23.325,-13.525);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#418100").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_36.setTransform(-23.325,-13.525);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#4E8700").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_37.setTransform(-23.325,-13.525);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#5C8C00").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_38.setTransform(-23.325,-13.525);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#699100").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_39.setTransform(-23.325,-13.525);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#769700").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_40.setTransform(-23.325,-13.525);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#839C00").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_41.setTransform(-23.325,-13.525);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#90A200").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_42.setTransform(-23.325,-13.525);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#9DA700").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_43.setTransform(-23.325,-13.525);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#AAAD00").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_44.setTransform(-23.325,-13.525);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#B7B200").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_45.setTransform(-23.325,-13.525);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#B5A500").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_46.setTransform(-23.325,-13.525);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#B39900").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_47.setTransform(-23.325,-13.525);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#B18C00").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_48.setTransform(-23.325,-13.525);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#AE7F00").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_49.setTransform(-23.325,-13.525);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#AC7200").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_50.setTransform(-23.325,-13.525);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#AA6600").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_51.setTransform(-23.325,-13.525);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#A85900").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_52.setTransform(-23.325,-13.525);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#A64C00").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_53.setTransform(-23.325,-13.525);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#A44000").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_54.setTransform(-23.325,-13.525);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#A23300").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_55.setTransform(-23.325,-13.525);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#9F2600").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_56.setTransform(-23.325,-13.525);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#9D1900").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_57.setTransform(-23.325,-13.525);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#9B0D00").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_58.setTransform(-23.325,-13.525);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#990000").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_59.setTransform(-23.325,-13.525);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#A00012").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_60.setTransform(-23.325,-13.525);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#A80024").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_61.setTransform(-23.325,-13.525);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#AF0037").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_62.setTransform(-23.325,-13.525);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#B60049").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_63.setTransform(-23.325,-13.525);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#BD005B").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_64.setTransform(-23.325,-13.525);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#C5006D").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_65.setTransform(-23.325,-13.525);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#CC0080").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_66.setTransform(-23.325,-13.525);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#D30092").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_67.setTransform(-23.325,-13.525);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#DB00A4").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_68.setTransform(-23.325,-13.525);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#E200B6").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_69.setTransform(-23.325,-13.525);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#E900C8").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_70.setTransform(-23.325,-13.525);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#F000DB").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_71.setTransform(-23.325,-13.525);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#F800ED").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_72.setTransform(-23.325,-13.525);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#FF00FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_73.setTransform(-23.325,-13.525);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#ED00FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_74.setTransform(-23.325,-13.525);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#DB00FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_75.setTransform(-23.325,-13.525);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#C800FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_76.setTransform(-23.325,-13.525);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#B600FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_77.setTransform(-23.325,-13.525);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#A400FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_78.setTransform(-23.325,-13.525);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#9200FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_79.setTransform(-23.325,-13.525);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#8000FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_80.setTransform(-23.325,-13.525);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#6D00FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_81.setTransform(-23.325,-13.525);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#5B00FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_82.setTransform(-23.325,-13.525);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#4900FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_83.setTransform(-23.325,-13.525);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#3700FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_84.setTransform(-23.325,-13.525);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#2400FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_85.setTransform(-23.325,-13.525);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#1200FF").s().p("Al1AjIG1m3IE2G3Ik2Fyg");
	this.shape_86.setTransform(-23.325,-13.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3}]}).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_34}]},1).to({state:[{t:this.shape_35}]},1).to({state:[{t:this.shape_36}]},1).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).to({state:[{t:this.shape_39}]},1).to({state:[{t:this.shape_40}]},1).to({state:[{t:this.shape_41}]},1).to({state:[{t:this.shape_42}]},1).to({state:[{t:this.shape_43}]},1).to({state:[{t:this.shape_44}]},1).to({state:[{t:this.shape_45}]},1).to({state:[{t:this.shape_45}]},1).to({state:[{t:this.shape_46}]},1).to({state:[{t:this.shape_47}]},1).to({state:[{t:this.shape_48}]},1).to({state:[{t:this.shape_49}]},1).to({state:[{t:this.shape_50}]},1).to({state:[{t:this.shape_51}]},1).to({state:[{t:this.shape_52}]},1).to({state:[{t:this.shape_53}]},1).to({state:[{t:this.shape_54}]},1).to({state:[{t:this.shape_55}]},1).to({state:[{t:this.shape_56}]},1).to({state:[{t:this.shape_57}]},1).to({state:[{t:this.shape_58}]},1).to({state:[{t:this.shape_59}]},1).to({state:[{t:this.shape_59}]},1).to({state:[{t:this.shape_60}]},1).to({state:[{t:this.shape_61}]},1).to({state:[{t:this.shape_62}]},1).to({state:[{t:this.shape_63}]},1).to({state:[{t:this.shape_64}]},1).to({state:[{t:this.shape_65}]},1).to({state:[{t:this.shape_66}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_68}]},1).to({state:[{t:this.shape_69}]},1).to({state:[{t:this.shape_70}]},1).to({state:[{t:this.shape_71}]},1).to({state:[{t:this.shape_72}]},1).to({state:[{t:this.shape_73}]},1).to({state:[{t:this.shape_73}]},1).to({state:[{t:this.shape_74}]},1).to({state:[{t:this.shape_75}]},1).to({state:[{t:this.shape_76}]},1).to({state:[{t:this.shape_77}]},1).to({state:[{t:this.shape_78}]},1).to({state:[{t:this.shape_79}]},1).to({state:[{t:this.shape_80}]},1).to({state:[{t:this.shape_81}]},1).to({state:[{t:this.shape_82}]},1).to({state:[{t:this.shape_83}]},1).to({state:[{t:this.shape_84}]},1).to({state:[{t:this.shape_85}]},1).to({state:[{t:this.shape_86}]},1).to({state:[{t:this.shape_3}]},1).wait(1));

	// C_2
	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#9999FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_87.setTransform(14.05,-39.075);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#8EA0FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_88.setTransform(14.05,-39.075);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#83A8FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_89.setTransform(14.05,-39.075);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#78AFFF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_90.setTransform(14.05,-39.075);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#6DB6FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_91.setTransform(14.05,-39.075);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#62BDFF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_92.setTransform(14.05,-39.075);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#57C5FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_93.setTransform(14.05,-39.075);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#4DCCFF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_94.setTransform(14.05,-39.075);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#42D3FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_95.setTransform(14.05,-39.075);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#37DBFF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_96.setTransform(14.05,-39.075);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#2CE2FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_97.setTransform(14.05,-39.075);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#21E9FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_98.setTransform(14.05,-39.075);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#16F0FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_99.setTransform(14.05,-39.075);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#0BF8FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_100.setTransform(14.05,-39.075);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#00FFFF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_101.setTransform(14.05,-39.075);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#00FAED").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_102.setTransform(14.05,-39.075);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#00F5DB").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_103.setTransform(14.05,-39.075);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#00F0C8").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_104.setTransform(14.05,-39.075);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#00EAB6").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_105.setTransform(14.05,-39.075);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#00E5A4").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_106.setTransform(14.05,-39.075);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#00E092").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_107.setTransform(14.05,-39.075);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#00DB80").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_108.setTransform(14.05,-39.075);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#00D66D").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_109.setTransform(14.05,-39.075);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#00D15B").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_110.setTransform(14.05,-39.075);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#00CC49").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_111.setTransform(14.05,-39.075);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#00C637").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_112.setTransform(14.05,-39.075);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#00C124").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_113.setTransform(14.05,-39.075);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#00BC12").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_114.setTransform(14.05,-39.075);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#00B700").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_115.setTransform(14.05,-39.075);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#12BC00").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_116.setTransform(14.05,-39.075);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#24C100").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_117.setTransform(14.05,-39.075);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#37C600").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_118.setTransform(14.05,-39.075);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#49CC00").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_119.setTransform(14.05,-39.075);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#5BD100").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_120.setTransform(14.05,-39.075);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#6DD600").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_121.setTransform(14.05,-39.075);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#80DB00").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_122.setTransform(14.05,-39.075);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#92E000").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_123.setTransform(14.05,-39.075);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#A4E500").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_124.setTransform(14.05,-39.075);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#B6EA00").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_125.setTransform(14.05,-39.075);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#C8F000").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_126.setTransform(14.05,-39.075);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#DBF500").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_127.setTransform(14.05,-39.075);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#EDFA00").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_128.setTransform(14.05,-39.075);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#FFFF00").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_129.setTransform(14.05,-39.075);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#FFED00").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_130.setTransform(14.05,-39.075);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#FFDB00").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_131.setTransform(14.05,-39.075);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#FFC800").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_132.setTransform(14.05,-39.075);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#FFB600").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_133.setTransform(14.05,-39.075);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#FFA400").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_134.setTransform(14.05,-39.075);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#FF9200").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_135.setTransform(14.05,-39.075);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#FF8000").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_136.setTransform(14.05,-39.075);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#FF6D00").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_137.setTransform(14.05,-39.075);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#FF5B00").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_138.setTransform(14.05,-39.075);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#FF4900").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_139.setTransform(14.05,-39.075);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#FF3700").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_140.setTransform(14.05,-39.075);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#FF2400").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_141.setTransform(14.05,-39.075);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#FF1200").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_142.setTransform(14.05,-39.075);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#FF0000").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_143.setTransform(14.05,-39.075);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#FF0F12").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_144.setTransform(14.05,-39.075);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#FF1D24").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_145.setTransform(14.05,-39.075);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#FF2C37").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_146.setTransform(14.05,-39.075);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#FF3A49").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_147.setTransform(14.05,-39.075);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#FF495B").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_148.setTransform(14.05,-39.075);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#FF576D").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_149.setTransform(14.05,-39.075);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#FF6680").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_150.setTransform(14.05,-39.075);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#FF7592").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_151.setTransform(14.05,-39.075);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#FF83A4").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_152.setTransform(14.05,-39.075);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#FF92B6").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_153.setTransform(14.05,-39.075);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#FFA0C8").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_154.setTransform(14.05,-39.075);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#FFAFDB").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_155.setTransform(14.05,-39.075);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#FFBDED").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_156.setTransform(14.05,-39.075);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#FFCCFF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_157.setTransform(14.05,-39.075);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#F8C8FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_158.setTransform(14.05,-39.075);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#F0C5FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_159.setTransform(14.05,-39.075);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#E9C1FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_160.setTransform(14.05,-39.075);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#E2BDFF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_161.setTransform(14.05,-39.075);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#DBBAFF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_162.setTransform(14.05,-39.075);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#D3B6FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_163.setTransform(14.05,-39.075);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#CCB3FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_164.setTransform(14.05,-39.075);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#C5AFFF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_165.setTransform(14.05,-39.075);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#BDABFF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_166.setTransform(14.05,-39.075);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#B6A8FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_167.setTransform(14.05,-39.075);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#AFA4FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_168.setTransform(14.05,-39.075);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#A8A0FF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_169.setTransform(14.05,-39.075);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#A09DFF").s().p("Ak1iUIE1k1IE2G4IlEHbg");
	this.shape_170.setTransform(14.05,-39.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_87}]}).to({state:[{t:this.shape_88}]},1).to({state:[{t:this.shape_89}]},1).to({state:[{t:this.shape_90}]},1).to({state:[{t:this.shape_91}]},1).to({state:[{t:this.shape_92}]},1).to({state:[{t:this.shape_93}]},1).to({state:[{t:this.shape_94}]},1).to({state:[{t:this.shape_95}]},1).to({state:[{t:this.shape_96}]},1).to({state:[{t:this.shape_97}]},1).to({state:[{t:this.shape_98}]},1).to({state:[{t:this.shape_99}]},1).to({state:[{t:this.shape_100}]},1).to({state:[{t:this.shape_101}]},1).to({state:[{t:this.shape_101}]},1).to({state:[{t:this.shape_102}]},1).to({state:[{t:this.shape_103}]},1).to({state:[{t:this.shape_104}]},1).to({state:[{t:this.shape_105}]},1).to({state:[{t:this.shape_106}]},1).to({state:[{t:this.shape_107}]},1).to({state:[{t:this.shape_108}]},1).to({state:[{t:this.shape_109}]},1).to({state:[{t:this.shape_110}]},1).to({state:[{t:this.shape_111}]},1).to({state:[{t:this.shape_112}]},1).to({state:[{t:this.shape_113}]},1).to({state:[{t:this.shape_114}]},1).to({state:[{t:this.shape_115}]},1).to({state:[{t:this.shape_115}]},1).to({state:[{t:this.shape_116}]},1).to({state:[{t:this.shape_117}]},1).to({state:[{t:this.shape_118}]},1).to({state:[{t:this.shape_119}]},1).to({state:[{t:this.shape_120}]},1).to({state:[{t:this.shape_121}]},1).to({state:[{t:this.shape_122}]},1).to({state:[{t:this.shape_123}]},1).to({state:[{t:this.shape_124}]},1).to({state:[{t:this.shape_125}]},1).to({state:[{t:this.shape_126}]},1).to({state:[{t:this.shape_127}]},1).to({state:[{t:this.shape_128}]},1).to({state:[{t:this.shape_129}]},1).to({state:[{t:this.shape_129}]},1).to({state:[{t:this.shape_130}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_132}]},1).to({state:[{t:this.shape_133}]},1).to({state:[{t:this.shape_134}]},1).to({state:[{t:this.shape_135}]},1).to({state:[{t:this.shape_136}]},1).to({state:[{t:this.shape_137}]},1).to({state:[{t:this.shape_138}]},1).to({state:[{t:this.shape_139}]},1).to({state:[{t:this.shape_140}]},1).to({state:[{t:this.shape_141}]},1).to({state:[{t:this.shape_142}]},1).to({state:[{t:this.shape_143}]},1).to({state:[{t:this.shape_143}]},1).to({state:[{t:this.shape_144}]},1).to({state:[{t:this.shape_145}]},1).to({state:[{t:this.shape_146}]},1).to({state:[{t:this.shape_147}]},1).to({state:[{t:this.shape_148}]},1).to({state:[{t:this.shape_149}]},1).to({state:[{t:this.shape_150}]},1).to({state:[{t:this.shape_151}]},1).to({state:[{t:this.shape_152}]},1).to({state:[{t:this.shape_153}]},1).to({state:[{t:this.shape_154}]},1).to({state:[{t:this.shape_155}]},1).to({state:[{t:this.shape_156}]},1).to({state:[{t:this.shape_157}]},1).to({state:[{t:this.shape_157}]},1).to({state:[{t:this.shape_158}]},1).to({state:[{t:this.shape_159}]},1).to({state:[{t:this.shape_160}]},1).to({state:[{t:this.shape_161}]},1).to({state:[{t:this.shape_162}]},1).to({state:[{t:this.shape_163}]},1).to({state:[{t:this.shape_164}]},1).to({state:[{t:this.shape_165}]},1).to({state:[{t:this.shape_166}]},1).to({state:[{t:this.shape_167}]},1).to({state:[{t:this.shape_168}]},1).to({state:[{t:this.shape_169}]},1).to({state:[{t:this.shape_170}]},1).to({state:[{t:this.shape_87}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-60.7,-84.9,121.4,169.8);


(lib.Background_Button = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Background_Button, new cjs.Rectangle(-540,-540,1080,1080), null);


(lib.Hat = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// C_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#0000FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape.setTransform(-23.225,7.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000DF9").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_1.setTransform(-23.225,7.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#001AF3").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_2.setTransform(-23.225,7.75);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#0027EC").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_3.setTransform(-23.225,7.75);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#0034E6").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_4.setTransform(-23.225,7.75);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#0041E0").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_5.setTransform(-23.225,7.75);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#004EDA").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_6.setTransform(-23.225,7.75);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#005BD4").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_7.setTransform(-23.225,7.75);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#0067CD").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_8.setTransform(-23.225,7.75);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#0074C7").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_9.setTransform(-23.225,7.75);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#0081C1").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_10.setTransform(-23.225,7.75);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#008EBB").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_11.setTransform(-23.225,7.75);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#009BB4").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_12.setTransform(-23.225,7.75);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#00A8AE").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_13.setTransform(-23.225,7.75);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#00B5A8").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_14.setTransform(-23.225,7.75);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#00AF9C").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_15.setTransform(-23.225,7.75);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#00AA90").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_16.setTransform(-23.225,7.75);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#00A484").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_17.setTransform(-23.225,7.75);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#009E78").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_18.setTransform(-23.225,7.75);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#00996C").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_19.setTransform(-23.225,7.75);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#009360").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_20.setTransform(-23.225,7.75);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#008E54").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_21.setTransform(-23.225,7.75);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#008848").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_22.setTransform(-23.225,7.75);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#00823C").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_23.setTransform(-23.225,7.75);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#007D30").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_24.setTransform(-23.225,7.75);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#007724").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_25.setTransform(-23.225,7.75);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#007118").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_26.setTransform(-23.225,7.75);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#006C0C").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_27.setTransform(-23.225,7.75);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#006600").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_28.setTransform(-23.225,7.75);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#0D6B00").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_29.setTransform(-23.225,7.75);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#1A7100").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_30.setTransform(-23.225,7.75);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#277600").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_31.setTransform(-23.225,7.75);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#347C00").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_32.setTransform(-23.225,7.75);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#418100").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_33.setTransform(-23.225,7.75);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#4E8700").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_34.setTransform(-23.225,7.75);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#5C8C00").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_35.setTransform(-23.225,7.75);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#699100").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_36.setTransform(-23.225,7.75);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#769700").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_37.setTransform(-23.225,7.75);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#839C00").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_38.setTransform(-23.225,7.75);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#90A200").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_39.setTransform(-23.225,7.75);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#9DA700").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_40.setTransform(-23.225,7.75);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#AAAD00").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_41.setTransform(-23.225,7.75);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#B7B200").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_42.setTransform(-23.225,7.75);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#B5A500").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_43.setTransform(-23.225,7.75);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#B39900").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_44.setTransform(-23.225,7.75);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#B18C00").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_45.setTransform(-23.225,7.75);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#AE7F00").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_46.setTransform(-23.225,7.75);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#AC7200").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_47.setTransform(-23.225,7.75);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#AA6600").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_48.setTransform(-23.225,7.75);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#A85900").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_49.setTransform(-23.225,7.75);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#A64C00").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_50.setTransform(-23.225,7.75);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#A44000").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_51.setTransform(-23.225,7.75);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#A23300").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_52.setTransform(-23.225,7.75);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#9F2600").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_53.setTransform(-23.225,7.75);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#9D1900").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_54.setTransform(-23.225,7.75);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#9B0D00").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_55.setTransform(-23.225,7.75);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#990000").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_56.setTransform(-23.225,7.75);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#A00012").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_57.setTransform(-23.225,7.75);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#A80024").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_58.setTransform(-23.225,7.75);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#AF0037").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_59.setTransform(-23.225,7.75);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#B60049").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_60.setTransform(-23.225,7.75);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#BD005B").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_61.setTransform(-23.225,7.75);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#C5006D").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_62.setTransform(-23.225,7.75);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#CC0080").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_63.setTransform(-23.225,7.75);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#D30092").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_64.setTransform(-23.225,7.75);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#DB00A4").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_65.setTransform(-23.225,7.75);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#E200B6").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_66.setTransform(-23.225,7.75);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#E900C8").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_67.setTransform(-23.225,7.75);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#F000DB").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_68.setTransform(-23.225,7.75);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#F800ED").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_69.setTransform(-23.225,7.75);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#FF00FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_70.setTransform(-23.225,7.75);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#ED00FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_71.setTransform(-23.225,7.75);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#DB00FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_72.setTransform(-23.225,7.75);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#C800FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_73.setTransform(-23.225,7.75);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#B600FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_74.setTransform(-23.225,7.75);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#A400FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_75.setTransform(-23.225,7.75);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#9200FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_76.setTransform(-23.225,7.75);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#8000FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_77.setTransform(-23.225,7.75);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#6D00FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_78.setTransform(-23.225,7.75);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#5B00FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_79.setTransform(-23.225,7.75);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#4900FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_80.setTransform(-23.225,7.75);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#3700FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_81.setTransform(-23.225,7.75);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#2400FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_82.setTransform(-23.225,7.75);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#1200FF").s().p("AwrItIAAiZMAhXgD/IAAGYgAgcosIGtAAICNJ2IraBbg");
	this.shape_83.setTransform(-23.225,7.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_34}]},1).to({state:[{t:this.shape_35}]},1).to({state:[{t:this.shape_36}]},1).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).to({state:[{t:this.shape_39}]},1).to({state:[{t:this.shape_40}]},1).to({state:[{t:this.shape_41}]},1).to({state:[{t:this.shape_42}]},1).to({state:[{t:this.shape_42}]},1).to({state:[{t:this.shape_43}]},1).to({state:[{t:this.shape_44}]},1).to({state:[{t:this.shape_45}]},1).to({state:[{t:this.shape_46}]},1).to({state:[{t:this.shape_47}]},1).to({state:[{t:this.shape_48}]},1).to({state:[{t:this.shape_49}]},1).to({state:[{t:this.shape_50}]},1).to({state:[{t:this.shape_51}]},1).to({state:[{t:this.shape_52}]},1).to({state:[{t:this.shape_53}]},1).to({state:[{t:this.shape_54}]},1).to({state:[{t:this.shape_55}]},1).to({state:[{t:this.shape_56}]},1).to({state:[{t:this.shape_56}]},1).to({state:[{t:this.shape_57}]},1).to({state:[{t:this.shape_58}]},1).to({state:[{t:this.shape_59}]},1).to({state:[{t:this.shape_60}]},1).to({state:[{t:this.shape_61}]},1).to({state:[{t:this.shape_62}]},1).to({state:[{t:this.shape_63}]},1).to({state:[{t:this.shape_64}]},1).to({state:[{t:this.shape_65}]},1).to({state:[{t:this.shape_66}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_68}]},1).to({state:[{t:this.shape_69}]},1).to({state:[{t:this.shape_70}]},1).to({state:[{t:this.shape_70}]},1).to({state:[{t:this.shape_71}]},1).to({state:[{t:this.shape_72}]},1).to({state:[{t:this.shape_73}]},1).to({state:[{t:this.shape_74}]},1).to({state:[{t:this.shape_75}]},1).to({state:[{t:this.shape_76}]},1).to({state:[{t:this.shape_77}]},1).to({state:[{t:this.shape_78}]},1).to({state:[{t:this.shape_79}]},1).to({state:[{t:this.shape_80}]},1).to({state:[{t:this.shape_81}]},1).to({state:[{t:this.shape_82}]},1).to({state:[{t:this.shape_83}]},1).to({state:[{t:this.shape}]},1).wait(1));

	// C_2
	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#000077").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_84.setTransform(73.45,0.025);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#000776").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_85.setTransform(73.45,0.025);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#000F75").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_86.setTransform(73.45,0.025);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#001673").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_87.setTransform(73.45,0.025);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#001D72").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_88.setTransform(73.45,0.025);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#002471").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_89.setTransform(73.45,0.025);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#002C70").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_90.setTransform(73.45,0.025);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#00336F").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_91.setTransform(73.45,0.025);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#003A6D").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_92.setTransform(73.45,0.025);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#00426C").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_93.setTransform(73.45,0.025);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#00496B").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_94.setTransform(73.45,0.025);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#00506A").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_95.setTransform(73.45,0.025);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#005768").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_96.setTransform(73.45,0.025);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#005F67").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_97.setTransform(73.45,0.025);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#006666").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_98.setTransform(73.45,0.025);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#00625F").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_99.setTransform(73.45,0.025);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#005F57").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_100.setTransform(73.45,0.025);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#005B50").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_101.setTransform(73.45,0.025);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#005749").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_102.setTransform(73.45,0.025);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#005442").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_103.setTransform(73.45,0.025);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#00503A").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_104.setTransform(73.45,0.025);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#004D33").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_105.setTransform(73.45,0.025);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#00492C").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_106.setTransform(73.45,0.025);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#004524").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_107.setTransform(73.45,0.025);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#00421D").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_108.setTransform(73.45,0.025);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#003E16").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_109.setTransform(73.45,0.025);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#003A0F").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_110.setTransform(73.45,0.025);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#003707").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_111.setTransform(73.45,0.025);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#003300").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_112.setTransform(73.45,0.025);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#073600").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_113.setTransform(73.45,0.025);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#0E3900").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_114.setTransform(73.45,0.025);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#153C00").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_115.setTransform(73.45,0.025);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#1B3F00").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_116.setTransform(73.45,0.025);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#224200").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_117.setTransform(73.45,0.025);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#294500").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_118.setTransform(73.45,0.025);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#304800").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_119.setTransform(73.45,0.025);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#374B00").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_120.setTransform(73.45,0.025);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#3E4E00").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_121.setTransform(73.45,0.025);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#455100").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_122.setTransform(73.45,0.025);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#4B5400").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_123.setTransform(73.45,0.025);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#525700").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_124.setTransform(73.45,0.025);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#595A00").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_125.setTransform(73.45,0.025);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#605D00").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_126.setTransform(73.45,0.025);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#5F5600").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_127.setTransform(73.45,0.025);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#5E5000").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_128.setTransform(73.45,0.025);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#5D4900").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_129.setTransform(73.45,0.025);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#5C4200").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_130.setTransform(73.45,0.025);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#5B3C00").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_131.setTransform(73.45,0.025);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#5A3500").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_132.setTransform(73.45,0.025);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#592F00").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_133.setTransform(73.45,0.025);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#572800").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_134.setTransform(73.45,0.025);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#562100").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_135.setTransform(73.45,0.025);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#551B00").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_136.setTransform(73.45,0.025);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#541400").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_137.setTransform(73.45,0.025);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#530D00").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_138.setTransform(73.45,0.025);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#520700").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_139.setTransform(73.45,0.025);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#510000").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_140.setTransform(73.45,0.025);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#56000B").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_141.setTransform(73.45,0.025);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#5B0016").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_142.setTransform(73.45,0.025);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#600021").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_143.setTransform(73.45,0.025);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#66002C").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_144.setTransform(73.45,0.025);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#6B0037").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_145.setTransform(73.45,0.025);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#700042").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_146.setTransform(73.45,0.025);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#75004D").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_147.setTransform(73.45,0.025);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#7A0057").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_148.setTransform(73.45,0.025);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#7F0062").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_149.setTransform(73.45,0.025);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#84006D").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_150.setTransform(73.45,0.025);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#8A0078").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_151.setTransform(73.45,0.025);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#8F0083").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_152.setTransform(73.45,0.025);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#94008E").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_153.setTransform(73.45,0.025);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#990099").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_154.setTransform(73.45,0.025);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#8E0097").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_155.setTransform(73.45,0.025);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#830094").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_156.setTransform(73.45,0.025);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#780092").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_157.setTransform(73.45,0.025);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#6D008F").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_158.setTransform(73.45,0.025);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#62008D").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_159.setTransform(73.45,0.025);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#57008A").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_160.setTransform(73.45,0.025);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#4D0088").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_161.setTransform(73.45,0.025);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#420086").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_162.setTransform(73.45,0.025);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#370083").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_163.setTransform(73.45,0.025);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#2C0081").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_164.setTransform(73.45,0.025);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#21007E").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_165.setTransform(73.45,0.025);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#16007C").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_166.setTransform(73.45,0.025);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#0B0079").s().p("AAoHhIA9j+IHQnPIAAGWInQHQgAohinIgTk4ICaiaICNJ3IibCZg");
	this.shape_167.setTransform(73.45,0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_84}]}).to({state:[{t:this.shape_85}]},1).to({state:[{t:this.shape_86}]},1).to({state:[{t:this.shape_87}]},1).to({state:[{t:this.shape_88}]},1).to({state:[{t:this.shape_89}]},1).to({state:[{t:this.shape_90}]},1).to({state:[{t:this.shape_91}]},1).to({state:[{t:this.shape_92}]},1).to({state:[{t:this.shape_93}]},1).to({state:[{t:this.shape_94}]},1).to({state:[{t:this.shape_95}]},1).to({state:[{t:this.shape_96}]},1).to({state:[{t:this.shape_97}]},1).to({state:[{t:this.shape_98}]},1).to({state:[{t:this.shape_98}]},1).to({state:[{t:this.shape_99}]},1).to({state:[{t:this.shape_100}]},1).to({state:[{t:this.shape_101}]},1).to({state:[{t:this.shape_102}]},1).to({state:[{t:this.shape_103}]},1).to({state:[{t:this.shape_104}]},1).to({state:[{t:this.shape_105}]},1).to({state:[{t:this.shape_106}]},1).to({state:[{t:this.shape_107}]},1).to({state:[{t:this.shape_108}]},1).to({state:[{t:this.shape_109}]},1).to({state:[{t:this.shape_110}]},1).to({state:[{t:this.shape_111}]},1).to({state:[{t:this.shape_112}]},1).to({state:[{t:this.shape_112}]},1).to({state:[{t:this.shape_113}]},1).to({state:[{t:this.shape_114}]},1).to({state:[{t:this.shape_115}]},1).to({state:[{t:this.shape_116}]},1).to({state:[{t:this.shape_117}]},1).to({state:[{t:this.shape_118}]},1).to({state:[{t:this.shape_119}]},1).to({state:[{t:this.shape_120}]},1).to({state:[{t:this.shape_121}]},1).to({state:[{t:this.shape_122}]},1).to({state:[{t:this.shape_123}]},1).to({state:[{t:this.shape_124}]},1).to({state:[{t:this.shape_125}]},1).to({state:[{t:this.shape_126}]},1).to({state:[{t:this.shape_126}]},1).to({state:[{t:this.shape_127}]},1).to({state:[{t:this.shape_128}]},1).to({state:[{t:this.shape_129}]},1).to({state:[{t:this.shape_130}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_132}]},1).to({state:[{t:this.shape_133}]},1).to({state:[{t:this.shape_134}]},1).to({state:[{t:this.shape_135}]},1).to({state:[{t:this.shape_136}]},1).to({state:[{t:this.shape_137}]},1).to({state:[{t:this.shape_138}]},1).to({state:[{t:this.shape_139}]},1).to({state:[{t:this.shape_140}]},1).to({state:[{t:this.shape_140}]},1).to({state:[{t:this.shape_141}]},1).to({state:[{t:this.shape_142}]},1).to({state:[{t:this.shape_143}]},1).to({state:[{t:this.shape_144}]},1).to({state:[{t:this.shape_145}]},1).to({state:[{t:this.shape_146}]},1).to({state:[{t:this.shape_147}]},1).to({state:[{t:this.shape_148}]},1).to({state:[{t:this.shape_149}]},1).to({state:[{t:this.shape_150}]},1).to({state:[{t:this.shape_151}]},1).to({state:[{t:this.shape_152}]},1).to({state:[{t:this.shape_153}]},1).to({state:[{t:this.shape_154}]},1).to({state:[{t:this.shape_154}]},1).to({state:[{t:this.shape_155}]},1).to({state:[{t:this.shape_156}]},1).to({state:[{t:this.shape_157}]},1).to({state:[{t:this.shape_158}]},1).to({state:[{t:this.shape_159}]},1).to({state:[{t:this.shape_160}]},1).to({state:[{t:this.shape_161}]},1).to({state:[{t:this.shape_162}]},1).to({state:[{t:this.shape_163}]},1).to({state:[{t:this.shape_164}]},1).to({state:[{t:this.shape_165}]},1).to({state:[{t:this.shape_166}]},1).to({state:[{t:this.shape_167}]},1).to({state:[{t:this.shape_84}]},1).wait(1));

	// C_3
	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#9999FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_168.setTransform(0,-7.625);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#8EA0FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_169.setTransform(0,-7.625);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#83A8FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_170.setTransform(0,-7.625);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#78AFFF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_171.setTransform(0,-7.625);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#6DB6FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_172.setTransform(0,-7.625);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#62BDFF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_173.setTransform(0,-7.625);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#57C5FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_174.setTransform(0,-7.625);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#4DCCFF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_175.setTransform(0,-7.625);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#42D3FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_176.setTransform(0,-7.625);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#37DBFF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_177.setTransform(0,-7.625);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#2CE2FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_178.setTransform(0,-7.625);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#21E9FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_179.setTransform(0,-7.625);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#16F0FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_180.setTransform(0,-7.625);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#0BF8FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_181.setTransform(0,-7.625);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#00FFFF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_182.setTransform(0,-7.625);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#00FAED").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_183.setTransform(0,-7.625);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#00F5DB").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_184.setTransform(0,-7.625);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#00F0C8").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_185.setTransform(0,-7.625);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#00EAB6").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_186.setTransform(0,-7.625);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#00E5A4").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_187.setTransform(0,-7.625);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#00E092").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_188.setTransform(0,-7.625);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#00DB80").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_189.setTransform(0,-7.625);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#00D66D").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_190.setTransform(0,-7.625);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#00D15B").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_191.setTransform(0,-7.625);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#00CC49").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_192.setTransform(0,-7.625);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#00C637").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_193.setTransform(0,-7.625);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#00C124").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_194.setTransform(0,-7.625);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#00BC12").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_195.setTransform(0,-7.625);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#00B700").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_196.setTransform(0,-7.625);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#12BC00").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_197.setTransform(0,-7.625);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#24C100").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_198.setTransform(0,-7.625);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#37C600").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_199.setTransform(0,-7.625);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#49CC00").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_200.setTransform(0,-7.625);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#5BD100").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_201.setTransform(0,-7.625);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#6DD600").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_202.setTransform(0,-7.625);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#80DB00").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_203.setTransform(0,-7.625);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#92E000").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_204.setTransform(0,-7.625);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#A4E500").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_205.setTransform(0,-7.625);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#B6EA00").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_206.setTransform(0,-7.625);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#C8F000").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_207.setTransform(0,-7.625);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#DBF500").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_208.setTransform(0,-7.625);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#EDFA00").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_209.setTransform(0,-7.625);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#FFFF00").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_210.setTransform(0,-7.625);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#FFED00").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_211.setTransform(0,-7.625);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#FFDB00").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_212.setTransform(0,-7.625);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#FFC800").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_213.setTransform(0,-7.625);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#FFB600").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_214.setTransform(0,-7.625);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#FFA400").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_215.setTransform(0,-7.625);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#FF9200").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_216.setTransform(0,-7.625);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#FF8000").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_217.setTransform(0,-7.625);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#FF6D00").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_218.setTransform(0,-7.625);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#FF5B00").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_219.setTransform(0,-7.625);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#FF4900").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_220.setTransform(0,-7.625);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#FF3700").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_221.setTransform(0,-7.625);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#FF2400").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_222.setTransform(0,-7.625);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f("#FF1200").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_223.setTransform(0,-7.625);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#FF0000").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_224.setTransform(0,-7.625);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#FF0F12").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_225.setTransform(0,-7.625);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#FF1D24").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_226.setTransform(0,-7.625);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#FF2C37").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_227.setTransform(0,-7.625);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#FF3A49").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_228.setTransform(0,-7.625);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#FF495B").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_229.setTransform(0,-7.625);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#FF576D").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_230.setTransform(0,-7.625);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#FF6680").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_231.setTransform(0,-7.625);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#FF7592").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_232.setTransform(0,-7.625);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#FF83A4").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_233.setTransform(0,-7.625);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f("#FF92B6").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_234.setTransform(0,-7.625);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#FFA0C8").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_235.setTransform(0,-7.625);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f("#FFAFDB").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_236.setTransform(0,-7.625);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#FFBDED").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_237.setTransform(0,-7.625);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#FFCCFF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_238.setTransform(0,-7.625);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#F8C8FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_239.setTransform(0,-7.625);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#F0C5FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_240.setTransform(0,-7.625);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#E9C1FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_241.setTransform(0,-7.625);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#E2BDFF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_242.setTransform(0,-7.625);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#DBBAFF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_243.setTransform(0,-7.625);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#D3B6FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_244.setTransform(0,-7.625);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#CCB3FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_245.setTransform(0,-7.625);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#C5AFFF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_246.setTransform(0,-7.625);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#BDABFF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_247.setTransform(0,-7.625);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f("#B6A8FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_248.setTransform(0,-7.625);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#AFA4FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_249.setTransform(0,-7.625);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f("#A8A0FF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_250.setTransform(0,-7.625);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#A09DFF").s().p("AtCBeMAhWgD9ImIIdMgifACwgAkFmSICcibIGtAAIhjDFg");
	this.shape_251.setTransform(0,-7.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_168}]}).to({state:[{t:this.shape_169}]},1).to({state:[{t:this.shape_170}]},1).to({state:[{t:this.shape_171}]},1).to({state:[{t:this.shape_172}]},1).to({state:[{t:this.shape_173}]},1).to({state:[{t:this.shape_174}]},1).to({state:[{t:this.shape_175}]},1).to({state:[{t:this.shape_176}]},1).to({state:[{t:this.shape_177}]},1).to({state:[{t:this.shape_178}]},1).to({state:[{t:this.shape_179}]},1).to({state:[{t:this.shape_180}]},1).to({state:[{t:this.shape_181}]},1).to({state:[{t:this.shape_182}]},1).to({state:[{t:this.shape_182}]},1).to({state:[{t:this.shape_183}]},1).to({state:[{t:this.shape_184}]},1).to({state:[{t:this.shape_185}]},1).to({state:[{t:this.shape_186}]},1).to({state:[{t:this.shape_187}]},1).to({state:[{t:this.shape_188}]},1).to({state:[{t:this.shape_189}]},1).to({state:[{t:this.shape_190}]},1).to({state:[{t:this.shape_191}]},1).to({state:[{t:this.shape_192}]},1).to({state:[{t:this.shape_193}]},1).to({state:[{t:this.shape_194}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_196}]},1).to({state:[{t:this.shape_196}]},1).to({state:[{t:this.shape_197}]},1).to({state:[{t:this.shape_198}]},1).to({state:[{t:this.shape_199}]},1).to({state:[{t:this.shape_200}]},1).to({state:[{t:this.shape_201}]},1).to({state:[{t:this.shape_202}]},1).to({state:[{t:this.shape_203}]},1).to({state:[{t:this.shape_204}]},1).to({state:[{t:this.shape_205}]},1).to({state:[{t:this.shape_206}]},1).to({state:[{t:this.shape_207}]},1).to({state:[{t:this.shape_208}]},1).to({state:[{t:this.shape_209}]},1).to({state:[{t:this.shape_210}]},1).to({state:[{t:this.shape_210}]},1).to({state:[{t:this.shape_211}]},1).to({state:[{t:this.shape_212}]},1).to({state:[{t:this.shape_213}]},1).to({state:[{t:this.shape_214}]},1).to({state:[{t:this.shape_215}]},1).to({state:[{t:this.shape_216}]},1).to({state:[{t:this.shape_217}]},1).to({state:[{t:this.shape_218}]},1).to({state:[{t:this.shape_219}]},1).to({state:[{t:this.shape_220}]},1).to({state:[{t:this.shape_221}]},1).to({state:[{t:this.shape_222}]},1).to({state:[{t:this.shape_223}]},1).to({state:[{t:this.shape_224}]},1).to({state:[{t:this.shape_224}]},1).to({state:[{t:this.shape_225}]},1).to({state:[{t:this.shape_226}]},1).to({state:[{t:this.shape_227}]},1).to({state:[{t:this.shape_228}]},1).to({state:[{t:this.shape_229}]},1).to({state:[{t:this.shape_230}]},1).to({state:[{t:this.shape_231}]},1).to({state:[{t:this.shape_232}]},1).to({state:[{t:this.shape_233}]},1).to({state:[{t:this.shape_234}]},1).to({state:[{t:this.shape_235}]},1).to({state:[{t:this.shape_236}]},1).to({state:[{t:this.shape_237}]},1).to({state:[{t:this.shape_238}]},1).to({state:[{t:this.shape_238}]},1).to({state:[{t:this.shape_239}]},1).to({state:[{t:this.shape_240}]},1).to({state:[{t:this.shape_241}]},1).to({state:[{t:this.shape_242}]},1).to({state:[{t:this.shape_243}]},1).to({state:[{t:this.shape_244}]},1).to({state:[{t:this.shape_245}]},1).to({state:[{t:this.shape_246}]},1).to({state:[{t:this.shape_247}]},1).to({state:[{t:this.shape_248}]},1).to({state:[{t:this.shape_249}]},1).to({state:[{t:this.shape_250}]},1).to({state:[{t:this.shape_251}]},1).to({state:[{t:this.shape_168}]},1).wait(1));

	// Button
	this.Button = new lib.Hat_Button();
	this.Button.name = "Button";

	this.timeline.addTween(cjs.Tween.get(this.Button).wait(90));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-130,-63.4,260,126.9);


(lib.Boot = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// C_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#990000").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape.setTransform(-23.225,5.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A00012").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_1.setTransform(-23.225,5.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A80024").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_2.setTransform(-23.225,5.8);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#AF0037").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_3.setTransform(-23.225,5.8);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#B60049").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_4.setTransform(-23.225,5.8);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#BD005B").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_5.setTransform(-23.225,5.8);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#C5006D").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_6.setTransform(-23.225,5.8);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#CC0080").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_7.setTransform(-23.225,5.8);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D30092").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_8.setTransform(-23.225,5.8);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#DB00A4").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_9.setTransform(-23.225,5.8);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#E200B6").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_10.setTransform(-23.225,5.8);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#E900C8").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_11.setTransform(-23.225,5.8);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F000DB").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_12.setTransform(-23.225,5.8);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F800ED").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_13.setTransform(-23.225,5.8);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FF00FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_14.setTransform(-23.225,5.8);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#ED00FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_15.setTransform(-23.225,5.8);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#DB00FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_16.setTransform(-23.225,5.8);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#C800FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_17.setTransform(-23.225,5.8);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#B600FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_18.setTransform(-23.225,5.8);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#A400FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_19.setTransform(-23.225,5.8);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#9200FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_20.setTransform(-23.225,5.8);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#8000FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_21.setTransform(-23.225,5.8);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#6D00FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_22.setTransform(-23.225,5.8);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#5B00FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_23.setTransform(-23.225,5.8);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#4900FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_24.setTransform(-23.225,5.8);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#3700FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_25.setTransform(-23.225,5.8);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#2400FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_26.setTransform(-23.225,5.8);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#1200FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_27.setTransform(-23.225,5.8);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#0000FF").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_28.setTransform(-23.225,5.8);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#000DF9").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_29.setTransform(-23.225,5.8);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#001AF3").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_30.setTransform(-23.225,5.8);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#0027EC").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_31.setTransform(-23.225,5.8);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#0034E6").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_32.setTransform(-23.225,5.8);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#0041E0").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_33.setTransform(-23.225,5.8);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#004EDA").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_34.setTransform(-23.225,5.8);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#005BD4").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_35.setTransform(-23.225,5.8);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#0067CD").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_36.setTransform(-23.225,5.8);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#0074C7").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_37.setTransform(-23.225,5.8);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#0081C1").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_38.setTransform(-23.225,5.8);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#008EBB").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_39.setTransform(-23.225,5.8);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#009BB4").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_40.setTransform(-23.225,5.8);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#00A8AE").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_41.setTransform(-23.225,5.8);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#00B5A8").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_42.setTransform(-23.225,5.8);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#00AF9C").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_43.setTransform(-23.225,5.8);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#00AA90").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_44.setTransform(-23.225,5.8);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#00A484").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_45.setTransform(-23.225,5.8);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#009E78").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_46.setTransform(-23.225,5.8);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#00996C").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_47.setTransform(-23.225,5.8);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#009360").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_48.setTransform(-23.225,5.8);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#008E54").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_49.setTransform(-23.225,5.8);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#008848").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_50.setTransform(-23.225,5.8);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#00823C").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_51.setTransform(-23.225,5.8);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#007D30").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_52.setTransform(-23.225,5.8);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#007724").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_53.setTransform(-23.225,5.8);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#007118").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_54.setTransform(-23.225,5.8);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#006C0C").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_55.setTransform(-23.225,5.8);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#006600").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_56.setTransform(-23.225,5.8);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#0D6B00").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_57.setTransform(-23.225,5.8);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#1A7100").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_58.setTransform(-23.225,5.8);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#277600").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_59.setTransform(-23.225,5.8);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#347C00").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_60.setTransform(-23.225,5.8);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#418100").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_61.setTransform(-23.225,5.8);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#4E8700").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_62.setTransform(-23.225,5.8);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#5C8C00").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_63.setTransform(-23.225,5.8);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#699100").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_64.setTransform(-23.225,5.8);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#769700").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_65.setTransform(-23.225,5.8);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#839C00").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_66.setTransform(-23.225,5.8);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#90A200").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_67.setTransform(-23.225,5.8);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#9DA700").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_68.setTransform(-23.225,5.8);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#AAAD00").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_69.setTransform(-23.225,5.8);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#B7B200").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_70.setTransform(-23.225,5.8);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#B5A500").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_71.setTransform(-23.225,5.8);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#B39900").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_72.setTransform(-23.225,5.8);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#B18C00").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_73.setTransform(-23.225,5.8);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#AE7F00").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_74.setTransform(-23.225,5.8);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#AC7200").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_75.setTransform(-23.225,5.8);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#AA6600").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_76.setTransform(-23.225,5.8);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#A85900").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_77.setTransform(-23.225,5.8);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#A64C00").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_78.setTransform(-23.225,5.8);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#A44000").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_79.setTransform(-23.225,5.8);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#A23300").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_80.setTransform(-23.225,5.8);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#9F2600").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_81.setTransform(-23.225,5.8);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#9D1900").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_82.setTransform(-23.225,5.8);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#9B0D00").s().p("AixOcIkKtCIjfNCImR3bIUBAAIjFKZIQbNCgAlQqzIg+joIKAAAIjoDog");
	this.shape_83.setTransform(-23.225,5.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_34}]},1).to({state:[{t:this.shape_35}]},1).to({state:[{t:this.shape_36}]},1).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).to({state:[{t:this.shape_39}]},1).to({state:[{t:this.shape_40}]},1).to({state:[{t:this.shape_41}]},1).to({state:[{t:this.shape_42}]},1).to({state:[{t:this.shape_42}]},1).to({state:[{t:this.shape_43}]},1).to({state:[{t:this.shape_44}]},1).to({state:[{t:this.shape_45}]},1).to({state:[{t:this.shape_46}]},1).to({state:[{t:this.shape_47}]},1).to({state:[{t:this.shape_48}]},1).to({state:[{t:this.shape_49}]},1).to({state:[{t:this.shape_50}]},1).to({state:[{t:this.shape_51}]},1).to({state:[{t:this.shape_52}]},1).to({state:[{t:this.shape_53}]},1).to({state:[{t:this.shape_54}]},1).to({state:[{t:this.shape_55}]},1).to({state:[{t:this.shape_56}]},1).to({state:[{t:this.shape_56}]},1).to({state:[{t:this.shape_57}]},1).to({state:[{t:this.shape_58}]},1).to({state:[{t:this.shape_59}]},1).to({state:[{t:this.shape_60}]},1).to({state:[{t:this.shape_61}]},1).to({state:[{t:this.shape_62}]},1).to({state:[{t:this.shape_63}]},1).to({state:[{t:this.shape_64}]},1).to({state:[{t:this.shape_65}]},1).to({state:[{t:this.shape_66}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_68}]},1).to({state:[{t:this.shape_69}]},1).to({state:[{t:this.shape_70}]},1).to({state:[{t:this.shape_70}]},1).to({state:[{t:this.shape_71}]},1).to({state:[{t:this.shape_72}]},1).to({state:[{t:this.shape_73}]},1).to({state:[{t:this.shape_74}]},1).to({state:[{t:this.shape_75}]},1).to({state:[{t:this.shape_76}]},1).to({state:[{t:this.shape_77}]},1).to({state:[{t:this.shape_78}]},1).to({state:[{t:this.shape_79}]},1).to({state:[{t:this.shape_80}]},1).to({state:[{t:this.shape_81}]},1).to({state:[{t:this.shape_82}]},1).to({state:[{t:this.shape_83}]},1).to({state:[{t:this.shape}]},1).wait(1));

	// C_2
	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#510000").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_84.setTransform(-22.625,0);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#56000B").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_85.setTransform(-22.625,0);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#5B0016").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_86.setTransform(-22.625,0);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#600021").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_87.setTransform(-22.625,0);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#66002C").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_88.setTransform(-22.625,0);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#6B0037").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_89.setTransform(-22.625,0);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#700042").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_90.setTransform(-22.625,0);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#75004D").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_91.setTransform(-22.625,0);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#7A0057").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_92.setTransform(-22.625,0);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#7F0062").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_93.setTransform(-22.625,0);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#84006D").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_94.setTransform(-22.625,0);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#8A0078").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_95.setTransform(-22.625,0);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#8F0083").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_96.setTransform(-22.625,0);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#94008E").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_97.setTransform(-22.625,0);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#990099").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_98.setTransform(-22.625,0);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#8E0097").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_99.setTransform(-22.625,0);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#830094").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_100.setTransform(-22.625,0);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#780092").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_101.setTransform(-22.625,0);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#6D008F").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_102.setTransform(-22.625,0);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#62008D").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_103.setTransform(-22.625,0);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#57008A").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_104.setTransform(-22.625,0);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#4D0088").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_105.setTransform(-22.625,0);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#420086").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_106.setTransform(-22.625,0);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#370083").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_107.setTransform(-22.625,0);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#2C0081").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_108.setTransform(-22.625,0);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#21007E").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_109.setTransform(-22.625,0);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#16007C").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_110.setTransform(-22.625,0);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#0B0079").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_111.setTransform(-22.625,0);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#000077").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_112.setTransform(-22.625,0);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#000776").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_113.setTransform(-22.625,0);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#000F75").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_114.setTransform(-22.625,0);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#001673").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_115.setTransform(-22.625,0);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#001D72").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_116.setTransform(-22.625,0);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#002471").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_117.setTransform(-22.625,0);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#002C70").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_118.setTransform(-22.625,0);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#00336F").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_119.setTransform(-22.625,0);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#003A6D").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_120.setTransform(-22.625,0);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#00426C").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_121.setTransform(-22.625,0);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#00496B").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_122.setTransform(-22.625,0);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#00506A").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_123.setTransform(-22.625,0);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#005768").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_124.setTransform(-22.625,0);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#005F67").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_125.setTransform(-22.625,0);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#006666").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_126.setTransform(-22.625,0);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#00625F").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_127.setTransform(-22.625,0);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#005F57").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_128.setTransform(-22.625,0);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#005B50").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_129.setTransform(-22.625,0);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#005749").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_130.setTransform(-22.625,0);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#005442").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_131.setTransform(-22.625,0);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#00503A").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_132.setTransform(-22.625,0);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#004D33").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_133.setTransform(-22.625,0);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#00492C").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_134.setTransform(-22.625,0);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#004524").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_135.setTransform(-22.625,0);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#00421D").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_136.setTransform(-22.625,0);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#003E16").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_137.setTransform(-22.625,0);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#003A0F").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_138.setTransform(-22.625,0);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#003707").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_139.setTransform(-22.625,0);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#003300").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_140.setTransform(-22.625,0);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#073600").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_141.setTransform(-22.625,0);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#0E3900").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_142.setTransform(-22.625,0);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#153C00").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_143.setTransform(-22.625,0);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#1B3F00").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_144.setTransform(-22.625,0);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#224200").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_145.setTransform(-22.625,0);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#294500").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_146.setTransform(-22.625,0);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#304800").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_147.setTransform(-22.625,0);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#374B00").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_148.setTransform(-22.625,0);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#3E4E00").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_149.setTransform(-22.625,0);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#455100").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_150.setTransform(-22.625,0);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#4B5400").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_151.setTransform(-22.625,0);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#525700").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_152.setTransform(-22.625,0);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#595A00").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_153.setTransform(-22.625,0);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#605D00").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_154.setTransform(-22.625,0);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#5F5600").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_155.setTransform(-22.625,0);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#5E5000").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_156.setTransform(-22.625,0);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#5D4900").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_157.setTransform(-22.625,0);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#5C4200").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_158.setTransform(-22.625,0);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#5B3C00").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_159.setTransform(-22.625,0);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#5A3500").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_160.setTransform(-22.625,0);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#592F00").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_161.setTransform(-22.625,0);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#572800").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_162.setTransform(-22.625,0);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#562100").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_163.setTransform(-22.625,0);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#551B00").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_164.setTransform(-22.625,0);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#541400").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_165.setTransform(-22.625,0);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#530D00").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_166.setTransform(-22.625,0);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#520700").s().p("AoTAMIITlHIjPNBInRHQgAALjKIDFk7IHRnQIjFKaInRHPgAp8p5IDojoIA+BQIAACYg");
	this.shape_167.setTransform(-22.625,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_84}]}).to({state:[{t:this.shape_85}]},1).to({state:[{t:this.shape_86}]},1).to({state:[{t:this.shape_87}]},1).to({state:[{t:this.shape_88}]},1).to({state:[{t:this.shape_89}]},1).to({state:[{t:this.shape_90}]},1).to({state:[{t:this.shape_91}]},1).to({state:[{t:this.shape_92}]},1).to({state:[{t:this.shape_93}]},1).to({state:[{t:this.shape_94}]},1).to({state:[{t:this.shape_95}]},1).to({state:[{t:this.shape_96}]},1).to({state:[{t:this.shape_97}]},1).to({state:[{t:this.shape_98}]},1).to({state:[{t:this.shape_98}]},1).to({state:[{t:this.shape_99}]},1).to({state:[{t:this.shape_100}]},1).to({state:[{t:this.shape_101}]},1).to({state:[{t:this.shape_102}]},1).to({state:[{t:this.shape_103}]},1).to({state:[{t:this.shape_104}]},1).to({state:[{t:this.shape_105}]},1).to({state:[{t:this.shape_106}]},1).to({state:[{t:this.shape_107}]},1).to({state:[{t:this.shape_108}]},1).to({state:[{t:this.shape_109}]},1).to({state:[{t:this.shape_110}]},1).to({state:[{t:this.shape_111}]},1).to({state:[{t:this.shape_112}]},1).to({state:[{t:this.shape_112}]},1).to({state:[{t:this.shape_113}]},1).to({state:[{t:this.shape_114}]},1).to({state:[{t:this.shape_115}]},1).to({state:[{t:this.shape_116}]},1).to({state:[{t:this.shape_117}]},1).to({state:[{t:this.shape_118}]},1).to({state:[{t:this.shape_119}]},1).to({state:[{t:this.shape_120}]},1).to({state:[{t:this.shape_121}]},1).to({state:[{t:this.shape_122}]},1).to({state:[{t:this.shape_123}]},1).to({state:[{t:this.shape_124}]},1).to({state:[{t:this.shape_125}]},1).to({state:[{t:this.shape_126}]},1).to({state:[{t:this.shape_126}]},1).to({state:[{t:this.shape_127}]},1).to({state:[{t:this.shape_128}]},1).to({state:[{t:this.shape_129}]},1).to({state:[{t:this.shape_130}]},1).to({state:[{t:this.shape_131}]},1).to({state:[{t:this.shape_132}]},1).to({state:[{t:this.shape_133}]},1).to({state:[{t:this.shape_134}]},1).to({state:[{t:this.shape_135}]},1).to({state:[{t:this.shape_136}]},1).to({state:[{t:this.shape_137}]},1).to({state:[{t:this.shape_138}]},1).to({state:[{t:this.shape_139}]},1).to({state:[{t:this.shape_140}]},1).to({state:[{t:this.shape_140}]},1).to({state:[{t:this.shape_141}]},1).to({state:[{t:this.shape_142}]},1).to({state:[{t:this.shape_143}]},1).to({state:[{t:this.shape_144}]},1).to({state:[{t:this.shape_145}]},1).to({state:[{t:this.shape_146}]},1).to({state:[{t:this.shape_147}]},1).to({state:[{t:this.shape_148}]},1).to({state:[{t:this.shape_149}]},1).to({state:[{t:this.shape_150}]},1).to({state:[{t:this.shape_151}]},1).to({state:[{t:this.shape_152}]},1).to({state:[{t:this.shape_153}]},1).to({state:[{t:this.shape_154}]},1).to({state:[{t:this.shape_154}]},1).to({state:[{t:this.shape_155}]},1).to({state:[{t:this.shape_156}]},1).to({state:[{t:this.shape_157}]},1).to({state:[{t:this.shape_158}]},1).to({state:[{t:this.shape_159}]},1).to({state:[{t:this.shape_160}]},1).to({state:[{t:this.shape_161}]},1).to({state:[{t:this.shape_162}]},1).to({state:[{t:this.shape_163}]},1).to({state:[{t:this.shape_164}]},1).to({state:[{t:this.shape_165}]},1).to({state:[{t:this.shape_166}]},1).to({state:[{t:this.shape_167}]},1).to({state:[{t:this.shape_84}]},1).wait(1));

	// C_3
	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#FF0000").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#FF0F12").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#FF1D24").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#FF2C37").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#FF3A49").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#FF495B").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#FF576D").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#FF6680").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#FF7592").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#FF83A4").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#FF92B6").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#FFA0C8").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#FFAFDB").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#FFBDED").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#FFCCFF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#F8C8FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#F0C5FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#E9C1FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#E2BDFF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#DBBAFF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#D3B6FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#CCB3FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#C5AFFF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#BDABFF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#B6A8FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#AFA4FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#A8A0FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#A09DFF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#9999FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#8EA0FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#83A8FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#78AFFF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#6DB6FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#62BDFF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#57C5FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#4DCCFF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#42D3FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#37DBFF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#2CE2FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#21E9FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#16F0FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#0BF8FF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#00FFFF").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#00FAED").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#00F5DB").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#00F0C8").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#00EAB6").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#00E5A4").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#00E092").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#00DB80").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#00D66D").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#00D15B").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#00CC49").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#00C637").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#00C124").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f("#00BC12").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#00B700").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#12BC00").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#24C100").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#37C600").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#49CC00").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#5BD100").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#6DD600").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#80DB00").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#92E000").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#A4E500").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f("#B6EA00").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#C8F000").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f("#DBF500").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#EDFA00").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#FFFF00").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#FFED00").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#FFDB00").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#FFC800").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#FFB600").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#FFA400").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#FF9200").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#FF8000").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#FF6D00").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#FF5B00").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f("#FF4900").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#FF3700").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f("#FF2400").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#FF1200").s().p("AmUB0IKNmvIQbNBInRHQgA0ToFIHQnQIUBAAIm0I1g");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_168}]}).to({state:[{t:this.shape_169}]},1).to({state:[{t:this.shape_170}]},1).to({state:[{t:this.shape_171}]},1).to({state:[{t:this.shape_172}]},1).to({state:[{t:this.shape_173}]},1).to({state:[{t:this.shape_174}]},1).to({state:[{t:this.shape_175}]},1).to({state:[{t:this.shape_176}]},1).to({state:[{t:this.shape_177}]},1).to({state:[{t:this.shape_178}]},1).to({state:[{t:this.shape_179}]},1).to({state:[{t:this.shape_180}]},1).to({state:[{t:this.shape_181}]},1).to({state:[{t:this.shape_182}]},1).to({state:[{t:this.shape_182}]},1).to({state:[{t:this.shape_183}]},1).to({state:[{t:this.shape_184}]},1).to({state:[{t:this.shape_185}]},1).to({state:[{t:this.shape_186}]},1).to({state:[{t:this.shape_187}]},1).to({state:[{t:this.shape_188}]},1).to({state:[{t:this.shape_189}]},1).to({state:[{t:this.shape_190}]},1).to({state:[{t:this.shape_191}]},1).to({state:[{t:this.shape_192}]},1).to({state:[{t:this.shape_193}]},1).to({state:[{t:this.shape_194}]},1).to({state:[{t:this.shape_195}]},1).to({state:[{t:this.shape_196}]},1).to({state:[{t:this.shape_196}]},1).to({state:[{t:this.shape_197}]},1).to({state:[{t:this.shape_198}]},1).to({state:[{t:this.shape_199}]},1).to({state:[{t:this.shape_200}]},1).to({state:[{t:this.shape_201}]},1).to({state:[{t:this.shape_202}]},1).to({state:[{t:this.shape_203}]},1).to({state:[{t:this.shape_204}]},1).to({state:[{t:this.shape_205}]},1).to({state:[{t:this.shape_206}]},1).to({state:[{t:this.shape_207}]},1).to({state:[{t:this.shape_208}]},1).to({state:[{t:this.shape_209}]},1).to({state:[{t:this.shape_210}]},1).to({state:[{t:this.shape_210}]},1).to({state:[{t:this.shape_211}]},1).to({state:[{t:this.shape_212}]},1).to({state:[{t:this.shape_213}]},1).to({state:[{t:this.shape_214}]},1).to({state:[{t:this.shape_215}]},1).to({state:[{t:this.shape_216}]},1).to({state:[{t:this.shape_217}]},1).to({state:[{t:this.shape_218}]},1).to({state:[{t:this.shape_219}]},1).to({state:[{t:this.shape_220}]},1).to({state:[{t:this.shape_221}]},1).to({state:[{t:this.shape_222}]},1).to({state:[{t:this.shape_223}]},1).to({state:[{t:this.shape_224}]},1).to({state:[{t:this.shape_224}]},1).to({state:[{t:this.shape_225}]},1).to({state:[{t:this.shape_226}]},1).to({state:[{t:this.shape_227}]},1).to({state:[{t:this.shape_228}]},1).to({state:[{t:this.shape_229}]},1).to({state:[{t:this.shape_230}]},1).to({state:[{t:this.shape_231}]},1).to({state:[{t:this.shape_232}]},1).to({state:[{t:this.shape_233}]},1).to({state:[{t:this.shape_234}]},1).to({state:[{t:this.shape_235}]},1).to({state:[{t:this.shape_236}]},1).to({state:[{t:this.shape_237}]},1).to({state:[{t:this.shape_238}]},1).to({state:[{t:this.shape_238}]},1).to({state:[{t:this.shape_239}]},1).to({state:[{t:this.shape_240}]},1).to({state:[{t:this.shape_241}]},1).to({state:[{t:this.shape_242}]},1).to({state:[{t:this.shape_243}]},1).to({state:[{t:this.shape_244}]},1).to({state:[{t:this.shape_245}]},1).to({state:[{t:this.shape_246}]},1).to({state:[{t:this.shape_247}]},1).to({state:[{t:this.shape_248}]},1).to({state:[{t:this.shape_249}]},1).to({state:[{t:this.shape_250}]},1).to({state:[{t:this.shape_251}]},1).to({state:[{t:this.shape_168}]},1).wait(1));

	// Button
	this.Button = new lib.Boot_Button();
	this.Button.name = "Button";

	this.timeline.addTween(cjs.Tween.get(this.Button).wait(90));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-130,-98.1,260,196.3);


(lib.Background = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#00FF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#12FF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#24FF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#37FF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#49FF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#5BFF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#6DFF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#80FF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#92FF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A4FF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#B6FF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#C8FF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#DBFF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#EDFF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFF00").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#00FF12").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#00FF24").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#00FF37").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#00FF49").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#00FF5B").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#00FF6D").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#00FF80").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#00FF92").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#00FFA4").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#00FFB6").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#00FFC8").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#00FFDB").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#00FFED").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#00FFFF").s().p("EhUXBUYMAAAiovMCovAAAMAAACovg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape}]},1).wait(1));

	// Button
	this.Button = new lib.Background_Button();
	this.Button.name = "Button";

	this.timeline.addTween(cjs.Tween.get(this.Button).wait(60));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-540,-540,1080,1080);


(lib.Flamingo_Up = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Hat
	this.Hat = new lib.Hat();
	this.Hat.name = "Hat";
	this.Hat.setTransform(0,-426.6);

	this.timeline.addTween(cjs.Tween.get(this.Hat).wait(60));

	// Pupil
	this.instance = new lib.Pupil();
	this.instance.setTransform(-7.75,-248.05);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:-41.5},29,cjs.Ease.sineInOut).wait(1).to({y:-248.05},29,cjs.Ease.sineInOut).wait(1));

	// Eye
	this.Eye = new lib.Eye();
	this.Eye.name = "Eye";
	this.Eye.setTransform(-0.05,-286.85);

	this.timeline.addTween(cjs.Tween.get(this.Eye).to({y:-18.15},29,cjs.Ease.sineInOut).wait(1).to({y:-286.85},29,cjs.Ease.sineInOut).wait(1));

	// Beak
	this.Beak = new lib.Beak();
	this.Beak.name = "Beak";
	this.Beak.setTransform(94.3,-174.75);

	this.timeline.addTween(cjs.Tween.get(this.Beak).to({y:94},29,cjs.Ease.sineInOut).wait(1).to({y:-174.75},29,cjs.Ease.sineInOut).wait(1));

	// Body
	this.Body = new lib.Body();
	this.Body.name = "Body";
	this.Body.setTransform(-34.3,-150.1);

	this.timeline.addTween(cjs.Tween.get(this.Body).to({y:118.6},29,cjs.Ease.sineInOut).wait(1).to({y:-150.1},29,cjs.Ease.sineInOut).wait(1));

	// Button
	this.Button = new lib.Flamingo_Button();
	this.Button.name = "Button";
	this.Button.setTransform(0,-169.05);

	this.timeline.addTween(cjs.Tween.get(this.Button).to({y:99.65},29,cjs.Ease.sineInOut).wait(1).to({y:-169.05},29,cjs.Ease.sineInOut).wait(1));

	// Mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgE/AxlMAAAhjJIJ/AAMAAABjJg");
	mask.setTransform(-36.65,11.125);

	// Leg
	this.instance_1 = new lib.Leg();
	this.instance_1.setTransform(-34.75,161.7);

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({y:430.4},29,cjs.Ease.sineInOut).wait(1).to({y:161.7},29,cjs.Ease.sineInOut).wait(1));

	// Boot
	this.Boot = new lib.Boot();
	this.Boot.name = "Boot";
	this.Boot.setTransform(0,391.85);

	this.timeline.addTween(cjs.Tween.get(this.Boot).wait(60));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-155,-490,310,980);


(lib.Flamingo_Down = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Hat
	this.Hat = new lib.Hat();
	this.Hat.name = "Hat";
	this.Hat.setTransform(0,-426.6);

	this.timeline.addTween(cjs.Tween.get(this.Hat).wait(60));

	// Pupil
	this.instance = new lib.Pupil();
	this.instance.setTransform(-7.75,-41.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:-248.05},29,cjs.Ease.sineInOut).wait(1).to({y:-41.5},29,cjs.Ease.sineInOut).wait(1));

	// Eye
	this.Eye = new lib.Eye();
	this.Eye.name = "Eye";
	this.Eye.setTransform(-0.05,-18.15);

	this.timeline.addTween(cjs.Tween.get(this.Eye).to({y:-286.85},29,cjs.Ease.sineInOut).wait(1).to({y:-18.15},29,cjs.Ease.sineInOut).wait(1));

	// Beak
	this.Beak = new lib.Beak();
	this.Beak.name = "Beak";
	this.Beak.setTransform(94.3,94);

	this.timeline.addTween(cjs.Tween.get(this.Beak).to({y:-174.75},29,cjs.Ease.sineInOut).wait(1).to({y:94},29,cjs.Ease.sineInOut).wait(1));

	// Body
	this.Body = new lib.Body();
	this.Body.name = "Body";
	this.Body.setTransform(-34.3,118.6);

	this.timeline.addTween(cjs.Tween.get(this.Body).to({y:-150.1},29,cjs.Ease.sineInOut).wait(1).to({y:118.6},29,cjs.Ease.sineInOut).wait(1));

	// Button
	this.Button = new lib.Flamingo_Button();
	this.Button.name = "Button";
	this.Button.setTransform(0,99.65);

	this.timeline.addTween(cjs.Tween.get(this.Button).to({y:-169.05},29,cjs.Ease.sineInOut).wait(1).to({y:99.65},29,cjs.Ease.sineInOut).wait(1));

	// Mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgE/AxlMAAAhjJIJ/AAMAAABjJg");
	mask.setTransform(-36.65,11.125);

	// Leg
	this.instance_1 = new lib.Leg();
	this.instance_1.setTransform(-34.75,430.4);

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({y:161.7},29,cjs.Ease.sineInOut).wait(1).to({y:430.4},29,cjs.Ease.sineInOut).wait(1));

	// Boot
	this.Boot = new lib.Boot();
	this.Boot.name = "Boot";
	this.Boot.setTransform(0,391.85);

	this.timeline.addTween(cjs.Tween.get(this.Boot).wait(60));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-155,-490,310,980);


(lib.F6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L
	this.F_6 = new lib.Flamingo_Down();
	this.F_6.name = "F_6";
	this.F_6.setTransform(-1440,0);

	this.timeline.addTween(cjs.Tween.get(this.F_6).to({x:-1080},29).wait(1).to({x:-720},29).wait(1).to({x:-360},29).wait(1).to({x:0},29).wait(1).to({x:360},29).wait(1).to({x:720},29).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1595,-490,2470,1087.2);


(lib.F5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L
	this.F_5 = new lib.Flamingo_Up();
	this.F_5.name = "F_5";
	this.F_5.setTransform(-1080,0);

	this.timeline.addTween(cjs.Tween.get(this.F_5).to({x:-720},29).wait(1).to({x:-360},29).wait(1).to({x:0},29).wait(1).to({x:360},29).wait(1).to({x:720},29).to({_off:true},1).wait(30));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1235,-490,2110,980);


(lib.F4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L
	this.F_4 = new lib.Flamingo_Down();
	this.F_4.name = "F_4";
	this.F_4.setTransform(-720,0);

	this.timeline.addTween(cjs.Tween.get(this.F_4).to({x:-360},29).wait(1).to({x:0},29).wait(1).to({x:360},29).wait(1).to({x:720},29).to({_off:true},1).wait(60));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-875,-490,1750,1087.2);


(lib.F3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L
	this.F_3 = new lib.Flamingo_Up();
	this.F_3.name = "F_3";
	this.F_3.setTransform(-360,0);

	this.timeline.addTween(cjs.Tween.get(this.F_3).to({x:0},29).wait(1).to({x:360},29).wait(1).to({x:720},29).wait(1).to({x:-1440},0).to({x:-1080},29).wait(1).to({x:-720},29).wait(1).to({x:-360},29).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1595,-490,2470,980);


(lib.F2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L
	this.F_2 = new lib.Flamingo_Down();
	this.F_2.name = "F_2";

	this.timeline.addTween(cjs.Tween.get(this.F_2).to({x:360},29).wait(1).to({x:720},29).wait(1).to({x:-1440},0).to({x:-1080},29).wait(1).to({x:-720},29).wait(1).to({x:-360},29).wait(1).to({x:0},29).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1595,-490,2470,1087.2);


(lib.F1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// L
	this.F_1 = new lib.Flamingo_Up();
	this.F_1.name = "F_1";
	this.F_1.setTransform(360,0);

	this.timeline.addTween(cjs.Tween.get(this.F_1).to({x:720},29).wait(1).to({x:-1440},0).to({x:-1080},29).wait(1).to({x:-720},29).wait(1).to({x:-360},29).wait(1).to({x:0},29).wait(1).to({x:360},29).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1595,-490,2470,980);


// stage content:
(lib.Flamingos = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		this.F1.F_1.Hat.stop();
		
		this.F1.F_1.Hat.Button.addEventListener("click", F1_Hat.bind(this));
		
		function F1_Hat()
		{
			var clip = this.F1.F_1.Hat; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F2.F_2.Hat.stop();
		
		this.F2.F_2.Hat.Button.addEventListener("click", F2_Hat.bind(this));
		
		function F2_Hat()
		{
			var clip = this.F2.F_2.Hat; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F3.F_3.Hat.stop();
		
		this.F3.F_3.Hat.Button.addEventListener("click", F3_Hat.bind(this));
		
		function F3_Hat()
		{
			var clip = this.F3.F_3.Hat; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F4.F_4.Hat.stop();
		
		this.F4.F_4.Hat.Button.addEventListener("click", F4_Hat.bind(this));
		
		function F4_Hat()
		{
			var clip = this.F4.F_4.Hat; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F5.F_5.Hat.stop();
		
		this.F5.F_5.Hat.Button.addEventListener("click", F5_Hat.bind(this));
		
		function F5_Hat()
		{
			var clip = this.F5.F_5.Hat; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F6.F_6.Hat.stop();
		
		this.F6.F_6.Hat.Button.addEventListener("click", F6_Hat.bind(this));
		
		function F6_Hat()
		{
			var clip = this.F6.F_6.Hat; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		
		
		this.F1.F_1.Body.stop();
		this.F1.F_1.Eye.stop();
		this.F1.F_1.Beak.stop();
		
		this.F1.F_1.Button.addEventListener("click", F1.bind(this));
		
		function F1()
		{
			var clip = this.F1.F_1.Body; if (clip.paused) {clip.play();} else {clip.stop();}
			var clip = this.F1.F_1.Eye; if (clip.paused) {clip.play();} else {clip.stop();}
			var clip = this.F1.F_1.Beak; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F2.F_2.Body.stop();
		this.F2.F_2.Eye.stop();
		this.F2.F_2.Beak.stop();
		
		this.F2.F_2.Button.addEventListener("click", F2.bind(this));
		
		function F2()
		{
			var clip = this.F2.F_2.Body; if (clip.paused) {clip.play();} else {clip.stop();}
			var clip = this.F2.F_2.Eye; if (clip.paused) {clip.play();} else {clip.stop();}
			var clip = this.F2.F_2.Beak; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F3.F_3.Body.stop();
		this.F3.F_3.Eye.stop();
		this.F3.F_3.Beak.stop();
		
		this.F3.F_3.Button.addEventListener("click", F3.bind(this));
		
		function F3()
		{
			var clip = this.F3.F_3.Body; if (clip.paused) {clip.play();} else {clip.stop();}
			var clip = this.F3.F_3.Eye; if (clip.paused) {clip.play();} else {clip.stop();}
			var clip = this.F3.F_3.Beak; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F4.F_4.Body.stop();
		this.F4.F_4.Eye.stop();
		this.F4.F_4.Beak.stop();
		
		this.F4.F_4.Button.addEventListener("click", F4.bind(this));
		
		function F4()
		{
			var clip = this.F4.F_4.Body; if (clip.paused) {clip.play();} else {clip.stop();}
			var clip = this.F4.F_4.Eye; if (clip.paused) {clip.play();} else {clip.stop();}
			var clip = this.F4.F_4.Beak; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F5.F_5.Body.stop();
		this.F5.F_5.Eye.stop();
		this.F5.F_5.Beak.stop();
		
		this.F5.F_5.Button.addEventListener("click", F5.bind(this));
		
		function F5()
		{
			var clip = this.F5.F_5.Body; if (clip.paused) {clip.play();} else {clip.stop();}
			var clip = this.F5.F_5.Eye; if (clip.paused) {clip.play();} else {clip.stop();}
			var clip = this.F5.F_5.Beak; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F6.F_6.Body.stop();
		this.F6.F_6.Eye.stop();
		this.F6.F_6.Beak.stop();
		
		this.F6.F_6.Button.addEventListener("click", F6.bind(this));
		
		function F6()
		{
			var clip = this.F6.F_6.Body; if (clip.paused) {clip.play();} else {clip.stop();}
			var clip = this.F6.F_6.Eye; if (clip.paused) {clip.play();} else {clip.stop();}
			var clip = this.F6.F_6.Beak; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		
		
		this.F1.F_1.Boot.stop();
		
		this.F1.F_1.Boot.Button.addEventListener("click", F1_Boot.bind(this));
		
		function F1_Boot()
		{
			var clip = this.F1.F_1.Boot; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F2.F_2.Boot.stop();
		
		this.F2.F_2.Boot.Button.addEventListener("click", F2_Boot.bind(this));
		
		function F2_Boot()
		{
			var clip = this.F2.F_2.Boot; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F3.F_3.Boot.stop();
		
		this.F3.F_3.Boot.Button.addEventListener("click", F3_Boot.bind(this));
		
		function F3_Boot()
		{
			var clip = this.F3.F_3.Boot; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F4.F_4.Boot.stop();
		
		this.F4.F_4.Boot.Button.addEventListener("click", F4_Boot.bind(this));
		
		function F4_Boot()
		{
			var clip = this.F4.F_4.Boot; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F5.F_5.Boot.stop();
		
		this.F5.F_5.Boot.Button.addEventListener("click", F5_Boot.bind(this));
		
		function F5_Boot()
		{
			var clip = this.F5.F_5.Boot; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		this.F6.F_6.Boot.stop();
		
		this.F6.F_6.Boot.Button.addEventListener("click", F6_Boot.bind(this));
		
		function F6_Boot()
		{
			var clip = this.F6.F_6.Boot; if (clip.paused) {clip.play();} else {clip.stop();}
		}
		
		
		
		
		this.Background.stop();
		
		this.Background.Button.addEventListener("click", Background.bind(this));
		
		function Background()
		{
			var clip = this.Background; if (clip.paused) {clip.play();} else {clip.stop();}
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// F1
	this.F1 = new lib.F1();
	this.F1.name = "F1";
	this.F1.setTransform(180,540,1,1,0,0,0,-360,0);

	this.timeline.addTween(cjs.Tween.get(this.F1).wait(1));

	// F2
	this.F2 = new lib.F2();
	this.F2.name = "F2";
	this.F2.setTransform(540,540);

	this.timeline.addTween(cjs.Tween.get(this.F2).wait(1));

	// F3
	this.F3 = new lib.F3();
	this.F3.name = "F3";
	this.F3.setTransform(540,540);

	this.timeline.addTween(cjs.Tween.get(this.F3).wait(1));

	// F4
	this.F4 = new lib.F4();
	this.F4.name = "F4";
	this.F4.setTransform(540,540);

	this.timeline.addTween(cjs.Tween.get(this.F4).wait(1));

	// F5
	this.F5 = new lib.F5();
	this.F5.name = "F5";
	this.F5.setTransform(180,540,1,1,0,0,0,-360,0);

	this.timeline.addTween(cjs.Tween.get(this.F5).wait(1));

	// F6
	this.F6 = new lib.F6();
	this.F6.name = "F6";
	this.F6.setTransform(-180,568.6,1,1,0,0,0,-720,28.6);

	this.timeline.addTween(cjs.Tween.get(this.F6).wait(1));

	// Background
	this.Background = new lib.Background();
	this.Background.name = "Background";
	this.Background.setTransform(540,540);

	this.timeline.addTween(cjs.Tween.get(this.Background).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-515,540,1595,597.2);
// library properties:
lib.properties = {
	id: '4C1DBE7E0B364DC2BFD2F0CA89140484',
	width: 1080,
	height: 1080,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['4C1DBE7E0B364DC2BFD2F0CA89140484'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused){
			stageChild.syncStreamSounds();
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;