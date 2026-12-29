//選手コメント前日取得(引数 登番
function funcBeforeComment( argTouban )
{
	var strComment = '';
	var strTouban = argTouban;
	if( strTouban === '3475'){
			strComment = 'エンジン勝率ほどではなく、２連対率３２～３５％くらい。';
	}else if( strTouban === '3477'){
			strComment = '足は普通。やっているのは回転調整だけ。';
	}else if( strTouban === '3497'){
			strComment = '足は悪くない。気象に合わせてペラとチルトを合わせたい。';
	}else if( strTouban === '3616'){
			strComment = '小松卓司選手と一緒くらい。普通はあると思う。';
	}else if( strTouban === '3790'){
			strComment = '初日も良くなかったけど、２日目はもっと何もなかった。';
	}else if( strTouban === '3882'){
			strComment = '初日より出足は良くなったけど、足に余裕がない。';
	}else if( strTouban === '3898'){
			strComment = '何とか乗っているけど、出る感じのエンジンではない。';
	}else if( strTouban === '3905'){
			strComment = '足は普通くらい。回り過ぎている感じなので合わせたい。';
	}else if( strTouban === '4047'){
			strComment = '女子との差を感じたし、まだペラが合ってない。';
	}else if( strTouban === '4061'){
			strComment = '足に関しては前検よりいいけど、操縦性とかが気になる。';
	}else if( strTouban === '4117'){
			strComment = '２日目のように冷えたら乗れなくなることが分かった。';
	}else if( strTouban === '4161'){
			strComment = '少し伸び寄り。少し伸びるけど、少し出足があまい。';
	}else if( strTouban === '4169'){
			strComment = '小回りが出来るようになったし、少しは良くなっている。';
	}else if( strTouban === '4195'){
			strComment = 'ペラをやってピット離れが上向いたし、数字よりは動いている。';
	}else if( strTouban === '4203'){
			strComment = '直線は悪くないと思っていたけど、劣勢に感じた。';
	}else if( strTouban === '4230'){
			strComment = 'いいワケがないでしょ。';
	}else if( strTouban === '4244'){
			strComment = '足は悪くないと思うので、しっかりと合わせたい。';
	}else if( strTouban === '4247'){
			strComment = '出足や回り足はしっかりしてきた。';
	}else if( strTouban === '4283'){
			strComment = '初日は押していたけど、２日目は回り過ぎだった。';
	}else if( strTouban === '4329'){
			strComment = '足は悪くないけど、初日の方が舟の向きは良かった。';
	}else if( strTouban === '4339'){
			strComment = '伸びで下がるし、ターン回りも良くない。';
	}else if( strTouban === '4383'){
			strComment = 'ペラを少し叩いたけど、初日より出足がなかった。';
	}else if( strTouban === '4415'){
			strComment = 'ペラの調子は良くないけど、エンジンの力で伸びている。';
	}else if( strTouban === '4419'){
			strComment = '足は悪くないけど、乗り心地をもう少し合わせたい。';
	}else if( strTouban === '4505'){
			strComment = '※後半はキャブレターを交換も代わり映えせず。';
	}else if( strTouban === '4588'){
			strComment = '乗り心地は良くなっているけど、起こしがロスしていた。';
	}else if( strTouban === '4598'){
			strComment = '威張れる足ではないけど、出足寄りで悪くない。';
	}else if( strTouban === '4607'){
			strComment = '合えば足は悪くない。スタートは慎重になっている。';
	}else if( strTouban === '4641'){
			strComment = '足は十分にいい感じだが、スタートが行けていない。';
	}else if( strTouban === '4653'){
			strComment = '初日よりターン回りは良くなったけど、出て行く感じはない。';
	}else if( strTouban === '4660'){
			strComment = '普通くらいになったし、一走目を思えば良くなっている。';
	}else if( strTouban === '4663'){
			strComment = 'ターン回りはそこそこだけど行き足からスリット足が良くない。';
	}else if( strTouban === '4689'){
			strComment = 'ペラを叩き変えたけど、まだ体感が合っていない。';
	}else if( strTouban === '4752'){
			strComment = '直線は悪くないけど、もう少しターンの押しが欲しい。';
	}else if( strTouban === '4880'){
			strComment = '前検より上向きだし、伸び寄りで中堅よりいい。';
	}else if( strTouban === '4888'){
			strComment = '行き足中心にいいと思うし、舟の返りも悪くなかった。';
	}else if( strTouban === '4934'){
			strComment = 'バランスが取れているし、初日より良かった。';
	}else if( strTouban === '5061'){
			strComment = '普通かな。ペラを合わせられていない。';
	}else if( strTouban === '5087'){
			strComment = '試運転とレースで足が違うし、乗り心地がしっくりきていない。';
	}else if( strTouban === '5200'){
			strComment = '乗りやすさはあったけど、スタートで起きなかった。';
	}else if( strTouban === '5210'){
			strComment = 'レース足が良くて全体的にもいいと思う。';
	}else if( strTouban === '5314'){
			strComment = 'エンジンはいいと思うけど、進んでいなかった。';
	}else if( strTouban === '5318'){
			strComment = '佐藤航さんとは試運転から足の違いがあった。';
	}else if( strTouban === '5390'){
			strComment = '下がりはしないけど、良くもない。';
	}else{
	//例外
		strComment = '';
	}
	return strComment;
}
//選手コメント取得 引数 登番(当日コメント)
function funcToDayComment( argTouban )
{
	var strComment = '';
	var strTouban = argTouban;
	if( strTouban === '3475'){
		strComment = 'リングをローテーションしたけど、普通くらい。';
	}else if( strTouban === '3477'){
		strComment = '１マークで当たってしまったのもあるが数字通りの感じ。';
	}else if( strTouban === '3497'){
		strComment = '足は普通。両サイドの金児君や黒柳君が出ていた。';
	}else if( strTouban === '3616'){
		strComment = '新ペラを調整して最初よりは良くなっている。';
	}else if( strTouban === '3790'){
		strComment = 'エンジンは悪くないと思うけど、ペラを合わせられていない。';
	}else if( strTouban === '3882'){
		strComment = '出足、伸びとも半分良くなっているけど、それでも下の上。';
	}else if( strTouban === '3898'){
		strComment = 'いつものように出てはいないけど、エンジンの力は出せている。';
	}else if( strTouban === '3905'){
		strComment = '足は悪くないけど、回り過ぎで怖々乗っていた。';
	}else if( strTouban === '4047'){
		strComment = '決して悪くはないけど、勝率ほどの手応えはない。';
	}else if( strTouban === '4061'){
		strComment = '足がないから焦っている。';
	}else if( strTouban === '4117'){
		strComment = '足はいいけど、冷えた時の調整が合ってない。';
	}else if( strTouban === '4161'){
		strComment = 'スリット付近は優勢だったけど、乗りづらさがある。';
	}else if( strTouban === '4169'){
		strComment = 'グリップは良くなったけど、まだ伸びがあまい。';
	}else if( strTouban === '4195'){
		strComment = '初日と比較すると良くなっているけど、滑ったりするので…。';
	}else if( strTouban === '4230'){
		strComment = '分からない。';
	}else if( strTouban === '4244'){
		strComment = '３日目はペラ調整をしたら悪い方向へ行ってしまった。';
	}else if( strTouban === '4247'){
		strComment = '３日目の足は悪くなっていた。';
	}else if( strTouban === '4283'){
		strComment = '乗りやすくなったけど、まだエンジンの良さを生かせていない。';
	}else if( strTouban === '4329'){
		strComment = '少し乗りづらい時があるけど、戦える足はあると思う。';
	}else if( strTouban === '4339'){
		strComment = '伸びが普通になったし、プロペラの方向性は定まった。';
	}else if( strTouban === '4383'){
		strComment = '足は普通くらいで戦える足だと思っている。';
	}else if( strTouban === '4415'){
		strComment = '伸びは節イチ。エンジンは間違いなくいい。';
	}else if( strTouban === '4419'){
		strComment = '試運転は問題がないけど、レースで合わせられていない。';
	}else if( strTouban === '4505'){
		strComment = '大幅に調整を変えて底は脱した。';
	}else if( strTouban === '4588'){
		strComment = 'ギヤケースを調整して起こしの不安定さがなくなった。';
	}else if( strTouban === '4598'){
		strComment = '普通はあるけど、佐々木（翔斗）選手の方が全体的に良かった。';
	}else if( strTouban === '4607'){
		strComment = '足には少し余裕があるけど、エンジンがいいって感じではない。';
	}else if( strTouban === '4641'){
		strComment = '出足や回り足が良くて、行き足の延長で伸びも普通以上。';
	}else if( strTouban === '4653'){
		strComment = '伸びはいいけど、ターン回りが鈍い。押していない。';
	}else if( strTouban === '4660'){
		strComment = '１レースのメンバーが相手なら少し伸びていた。';
	}else if( strTouban === '4663'){
		strComment = '回った後や直線が良くない。';
	}else if( strTouban === '4689'){
		strComment = 'ペラを叩いているけど、全然合っていない。';
	}else if( strTouban === '4752'){
		strComment = '足は悪くないし、全体的にいい方だと思う。';
	}else if( strTouban === '4880'){
		strComment = 'セット交換が効いている。全体的に中の上くらい。';
	}else if( strTouban === '4888'){
		strComment = '行き足が良くて回ってからの押しもある。';
	}else if( strTouban === '4934'){
		strComment = '元々悪くなかったけど、回転のズレが解消してきた。';
	}else if( strTouban === '5061'){
		strComment = '３日目はスタート勝ち。内に伸び返されていた。';
	}else if( strTouban === '5087'){
		strComment = '足はいいと思うけど、冷えた時が良くない。';
	}else if( strTouban === '5210'){
		strComment = '出足や手前の感じが良かったし、３日目は調整が合っていた。';
	}else if( strTouban === '5314'){
		strComment = '乗りやすさはあったけど、足は分からなかった。';
	}else if( strTouban === '5318'){
		strComment = 'ペラ調整をしてターン回りが良かった。';
	}else if( strTouban === '5390'){
		strComment = '乗り心地は良くなったけど、出足はもう少し欲しい。';
	}else{
	//例外
		strComment = '';
	}
	return strComment;
}
//選手コメント当日New取得(引数 登番,順番1～4,レース番号(1走目に2走目は表示しないため、0は全表示),コメント表示=1.タイプを表示=2,レース番号を表示=3)
function funcToDayNewComment( argTouban , argOrder , argRacenum , argType )
{
	var strComment = '';
	var strTouban = argTouban;
	var strOrder = argOrder;
	var intRaceNum = argRacenum;
	var strType = argType;
	if( strTouban === '3475'){
		if( strOrder === '1'){
			if( intRaceNum >= 2){
				if( strType === '1' ){
					strComment = '今節は調整色々試したがしっくり来ず、昨日は乗り心地も△';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '2';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3475'){
		if( strOrder === '1'){
			if( intRaceNum >= 2){
				if( strType === '1' ){
					strComment = '今節は調整色々試したがしっくり来ず、昨日は乗り心地も△';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '2';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3475'){
		if( strOrder === '1'){
			if( intRaceNum >= 2){
				if( strType === '1' ){
					strComment = '今節は調整色々試したがしっくり来ず、昨日は乗り心地も△';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '2';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3475'){
		if( strOrder === '1'){
			if( intRaceNum >= 2){
				if( strType === '1' ){
					strComment = '今節は調整色々試したがしっくり来ず、昨日は乗り心地も△';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '2';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3477'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3477'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3477'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3477'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3497'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3497'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3497'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3497'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3616'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3616'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3616'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3616'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3790'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3790'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3790'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3790'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3882'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3882'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3882'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3882'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3898'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3898'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3898'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3898'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3905'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3905'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3905'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '3905'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4047'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4047'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4047'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4047'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4061'){
		if( strOrder === '1'){
			if( intRaceNum >= 9){
				if( strType === '1' ){
					strComment = '全体的な底上げ出来た。バランス取れていてレース足が〇。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '9';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4061'){
		if( strOrder === '1'){
			if( intRaceNum >= 9){
				if( strType === '1' ){
					strComment = '全体的な底上げ出来た。バランス取れていてレース足が〇。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '9';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4061'){
		if( strOrder === '1'){
			if( intRaceNum >= 9){
				if( strType === '1' ){
					strComment = '全体的な底上げ出来た。バランス取れていてレース足が〇。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '9';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4061'){
		if( strOrder === '1'){
			if( intRaceNum >= 9){
				if( strType === '1' ){
					strComment = '全体的な底上げ出来た。バランス取れていてレース足が〇。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '9';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4117'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4117'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4117'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4117'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4161'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4161'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4161'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4161'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4169'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4169'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4169'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4169'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4195'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4195'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4195'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4195'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4230'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4230'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4230'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4230'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4244'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4244'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4244'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4244'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4247'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4247'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4247'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4247'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4283'){
		if( strOrder === '1'){
			if( intRaceNum >= 7){
				if( strType === '1' ){
					strComment = '舟足は特徴なく極々普通。昨日より乗り心地が良化した。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '7';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4283'){
		if( strOrder === '1'){
			if( intRaceNum >= 7){
				if( strType === '1' ){
					strComment = '舟足は特徴なく極々普通。昨日より乗り心地が良化した。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '7';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4283'){
		if( strOrder === '1'){
			if( intRaceNum >= 7){
				if( strType === '1' ){
					strComment = '舟足は特徴なく極々普通。昨日より乗り心地が良化した。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '7';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4283'){
		if( strOrder === '1'){
			if( intRaceNum >= 7){
				if( strType === '1' ){
					strComment = '舟足は特徴なく極々普通。昨日より乗り心地が良化した。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '7';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4329'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4329'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4329'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4329'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4339'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4339'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4339'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4339'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4383'){
		if( strOrder === '1'){
			if( intRaceNum >= 10){
				if( strType === '1' ){
					strComment = '伸びて行く感じは無いが悪くないし、戦えるアシだと思う。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '10';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4383'){
		if( strOrder === '1'){
			if( intRaceNum >= 10){
				if( strType === '1' ){
					strComment = '伸びて行く感じは無いが悪くないし、戦えるアシだと思う。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '10';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4383'){
		if( strOrder === '1'){
			if( intRaceNum >= 10){
				if( strType === '1' ){
					strComment = '伸びて行く感じは無いが悪くないし、戦えるアシだと思う。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '10';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4383'){
		if( strOrder === '1'){
			if( intRaceNum >= 10){
				if( strType === '1' ){
					strComment = '伸びて行く感じは無いが悪くないし、戦えるアシだと思う。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '10';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4415'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4415'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4415'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4415'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4419'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4419'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4419'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4419'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4505'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4505'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4505'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4505'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4588'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4588'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4588'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4588'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4598'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4598'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4598'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4598'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4607'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4607'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4607'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4607'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4641'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4641'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4641'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4641'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4653'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4653'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4653'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4653'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4660'){
		if( strOrder === '1'){
			if( intRaceNum >= 4){
				if( strType === '1' ){
					strComment = '昨日より伸び△。悪くは無いがまだ調整バチッと合ってない';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '4';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4660'){
		if( strOrder === '1'){
			if( intRaceNum >= 4){
				if( strType === '1' ){
					strComment = '昨日より伸び△。悪くは無いがまだ調整バチッと合ってない';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '4';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4660'){
		if( strOrder === '1'){
			if( intRaceNum >= 4){
				if( strType === '1' ){
					strComment = '昨日より伸び△。悪くは無いがまだ調整バチッと合ってない';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '4';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4660'){
		if( strOrder === '1'){
			if( intRaceNum >= 4){
				if( strType === '1' ){
					strComment = '昨日より伸び△。悪くは無いがまだ調整バチッと合ってない';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '4';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4663'){
		if( strOrder === '1'){
			if( intRaceNum >= 6){
				if( strType === '1' ){
					strComment = '調整が追いついてない。直線はＳ次第、ターンの押し感△。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '6';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4663'){
		if( strOrder === '1'){
			if( intRaceNum >= 6){
				if( strType === '1' ){
					strComment = '調整が追いついてない。直線はＳ次第、ターンの押し感△。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '6';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4663'){
		if( strOrder === '1'){
			if( intRaceNum >= 6){
				if( strType === '1' ){
					strComment = '調整が追いついてない。直線はＳ次第、ターンの押し感△。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '6';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4663'){
		if( strOrder === '1'){
			if( intRaceNum >= 6){
				if( strType === '1' ){
					strComment = '調整が追いついてない。直線はＳ次第、ターンの押し感△。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '6';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4689'){
		if( strOrder === '1'){
			if( intRaceNum >= 12){
				if( strType === '1' ){
					strComment = '前日より乗り心地がよくなって、レースがしやすかった。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '12';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4689'){
		if( strOrder === '1'){
			if( intRaceNum >= 12){
				if( strType === '1' ){
					strComment = '前日より乗り心地がよくなって、レースがしやすかった。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '12';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4689'){
		if( strOrder === '1'){
			if( intRaceNum >= 12){
				if( strType === '1' ){
					strComment = '前日より乗り心地がよくなって、レースがしやすかった。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '12';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4689'){
		if( strOrder === '1'){
			if( intRaceNum >= 12){
				if( strType === '1' ){
					strComment = '前日より乗り心地がよくなって、レースがしやすかった。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '12';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4752'){
		if( strOrder === '1'){
			if( intRaceNum >= 11){
				if( strType === '1' ){
					strComment = '昨日より回った後の抜け感や向きが弱かったので調整。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '11';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4752'){
		if( strOrder === '1'){
			if( intRaceNum >= 11){
				if( strType === '1' ){
					strComment = '昨日より回った後の抜け感や向きが弱かったので調整。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '11';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4752'){
		if( strOrder === '1'){
			if( intRaceNum >= 11){
				if( strType === '1' ){
					strComment = '昨日より回った後の抜け感や向きが弱かったので調整。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '11';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4752'){
		if( strOrder === '1'){
			if( intRaceNum >= 11){
				if( strType === '1' ){
					strComment = '昨日より回った後の抜け感や向きが弱かったので調整。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '11';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4880'){
		if( strOrder === '1'){
			if( intRaceNum >= 3){
				if( strType === '1' ){
					strComment = 'バランス取れている、中でも伸びが良く中堅上位はある。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '3';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4880'){
		if( strOrder === '1'){
			if( intRaceNum >= 3){
				if( strType === '1' ){
					strComment = 'バランス取れている、中でも伸びが良く中堅上位はある。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '3';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4880'){
		if( strOrder === '1'){
			if( intRaceNum >= 3){
				if( strType === '1' ){
					strComment = 'バランス取れている、中でも伸びが良く中堅上位はある。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '3';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4880'){
		if( strOrder === '1'){
			if( intRaceNum >= 3){
				if( strType === '1' ){
					strComment = 'バランス取れている、中でも伸びが良く中堅上位はある。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '3';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4888'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4888'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4888'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4888'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4934'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4934'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4934'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '4934'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5061'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5061'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5061'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5061'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5087'){
		if( strOrder === '1'){
			if( intRaceNum >= 5){
				if( strType === '1' ){
					strComment = '昨日より回転上がり過ぎていた。Ｓしっかり出来るよう調整';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '5';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5087'){
		if( strOrder === '1'){
			if( intRaceNum >= 5){
				if( strType === '1' ){
					strComment = '昨日より回転上がり過ぎていた。Ｓしっかり出来るよう調整';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '5';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5087'){
		if( strOrder === '1'){
			if( intRaceNum >= 5){
				if( strType === '1' ){
					strComment = '昨日より回転上がり過ぎていた。Ｓしっかり出来るよう調整';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '5';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5087'){
		if( strOrder === '1'){
			if( intRaceNum >= 5){
				if( strType === '1' ){
					strComment = '昨日より回転上がり過ぎていた。Ｓしっかり出来るよう調整';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '5';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5210'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5210'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5210'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5210'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5314'){
		if( strOrder === '1'){
			if( intRaceNum >= 8){
				if( strType === '1' ){
					strComment = '思うように調整出来てない。モーター貰った時の方が〇。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '8';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5314'){
		if( strOrder === '1'){
			if( intRaceNum >= 8){
				if( strType === '1' ){
					strComment = '思うように調整出来てない。モーター貰った時の方が〇。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '8';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5314'){
		if( strOrder === '1'){
			if( intRaceNum >= 8){
				if( strType === '1' ){
					strComment = '思うように調整出来てない。モーター貰った時の方が〇。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '8';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5314'){
		if( strOrder === '1'){
			if( intRaceNum >= 8){
				if( strType === '1' ){
					strComment = '思うように調整出来てない。モーター貰った時の方が〇。';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '8';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5318'){
		if( strOrder === '1'){
			if( intRaceNum >= 1){
				if( strType === '1' ){
					strComment = 'ターン回り良いし、乗り心地も良かった。特訓比較は同じ位';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '1';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5318'){
		if( strOrder === '1'){
			if( intRaceNum >= 1){
				if( strType === '1' ){
					strComment = 'ターン回り良いし、乗り心地も良かった。特訓比較は同じ位';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '1';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5318'){
		if( strOrder === '1'){
			if( intRaceNum >= 1){
				if( strType === '1' ){
					strComment = 'ターン回り良いし、乗り心地も良かった。特訓比較は同じ位';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '1';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5318'){
		if( strOrder === '1'){
			if( intRaceNum >= 1){
				if( strType === '1' ){
					strComment = 'ターン回り良いし、乗り心地も良かった。特訓比較は同じ位';
				}else if( strType === '2' ){
					strComment = '2';
				}else if( strType === '3' ){
					strComment = '1';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5390'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5390'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5390'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else if( strTouban === '5390'){
		if( strOrder === '1'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '2'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '3'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else if( strOrder === '4'){
			if( intRaceNum >= 0){
				if( strType === '1' ){
					strComment = '';
				}else if( strType === '2' ){
					strComment = '';
				}else if( strType === '3' ){
					strComment = '0';
				}else{
					strComment = '';
				}
			}else{
				strComment = '';
			}
		}else{
			strComment = '';
		}
	}else{
	//例外
		strComment = '';
	}
	return strComment;
}
