// Все тексты игры. Ключи с точкой и SAID озвучены: после правки их нужно перезаписать.
const WORDS={
ru:{
 title:'Волшебная тетрадь',stickers:'Наклейки',sound:'Звук',home:'К тетради',level:'Уровень',listen:'Послушать',next:'Дальше',again:'Ещё раз',harder:'Сложнее',help:'Подсказка',back:'Шаг назад',clear:'Стереть всё',go:'Полетели!',
 g:{line:'Одной линией',mir:'Зеркало',bee:'Пчёлка',pnt:'Краски',sec:'Тайная картинка',cub:'Кубики'},
 s:{line:'Не отрывай карандаш',mir:'Дорисуй половинку',bee:'Составь маршрут',pnt:'Разлей по цветам',sec:'Числа подскажут',cub:'Представь и посчитай'},
 col:{r:'красный',o:'оранжевый',y:'жёлтый',g:'зелёный',b:'синий',v:'фиолетовый',p:'розовый',n:'коричневый',k:'чёрный'},
 up:'вверх',down:'вниз',left:'влево',right:'вправо',first:(a,b)=>`Без подсказок и ошибок: ${a} из ${b}`,
 yes1:'Верно!',yes2:'Отлично получилось!',yes3:'Вот это да!',yes4:'Умница!',won:'Ура! У тебя новая наклейка!',all:'Все наклейки собраны! Ты просто чудо!',
 'line.1':'Обведи всю фигуру одной линией. Не отрывай палец и не проходи по одной дорожке дважды.','line.stuck':'Дальше дороги нет. Вернись назад или начни с другой точки.',
 'mir.1':'Раскрась вторую половинку так, чтобы получилось как в зеркале.','mir.2':'Здесь два зеркала. Раскрась остальные три части.','mir.no':'Почти! Посмотри на клетки, которые отмечены.',
 'bee.1':'Помоги пчёлке долететь до цветка. Выложи стрелки и нажми зелёную кнопку.','bee.2':'Сначала собери нектар со всех цветов, а потом лети к горшочку с мёдом.','bee.3':'Карточек мало! Нажми на карточку несколько раз, и пчёлка полетит дальше.','bee.hit':'Ой! Туда лететь нельзя. Исправь отмеченную стрелку.','bee.far':'Пчёлка ещё не долетела. Добавь стрелки.','bee.miss':'Пчёлка пропустила цветок.',
 'pnt.1':'Переливай краски, чтобы в каждой баночке остался только один цвет.','pnt.no':'Лить можно только на такой же цвет или в пустую баночку.',
 'sec.1':'Число говорит, сколько клеток подряд закрасить в этом ряду или столбике.','sec.2':'Два числа значат две группы клеток. Между ними есть пустая клетка.','sec.no':'Почти! Проверь числа, которые ещё не погасли.',
 'cub.1':'Сколько здесь кубиков?','cub.2':'Сколько здесь кубиков? Не забудь те, которые спрятались под другими.','cub.3':'Как эта постройка выглядит сверху?','cub.no':'Посчитай ещё раз, по столбикам.','cub.no3':'Представь, что ты птичка и смотришь сверху.'},
en:{
 title:'Magic Notebook',stickers:'Stickers',sound:'Sound',home:'Back to the notebook',level:'Level',listen:'Listen',next:'Next',again:'Play again',harder:'Harder',help:'Hint',back:'One step back',clear:'Erase all',go:'Fly!',
 g:{line:'One line',mir:'Mirror',bee:'Busy bee',pnt:'Paints',sec:'Secret picture',cub:'Blocks'},
 s:{line:'Keep the pencil down',mir:'Finish the other half',bee:'Plan the way',pnt:'Sort the colours',sec:'Numbers will help',cub:'Imagine and count'},
 col:{r:'red',o:'orange',y:'yellow',g:'green',b:'blue',v:'purple',p:'pink',n:'brown',k:'black'},
 up:'up',down:'down',left:'left',right:'right',first:(a,b)=>`With no hints or mistakes: ${a} of ${b}`,
 yes1:'That is right!',yes2:'It turned out great!',yes3:'Wow, look at that!',yes4:'You are so clever!',won:'Hooray! You have a new sticker!',all:'You have all the stickers! You are amazing!',
 'line.1':'Trace the whole shape with one line. Keep your finger down, and never use the same path twice.','line.stuck':'There is no way to go from here. Go back, or start from another dot.',
 'mir.1':'Colour the other half so it looks like a mirror.','mir.2':'Here are two mirrors. Colour the other three parts.','mir.no':'Almost! Look at the marked squares.',
 'bee.1':'Help the bee fly to the flower. Put the arrows in a row, then press the green button.','bee.2':'First visit all the flowers, then fly to the honey pot.','bee.3':'You have only a few cards! Tap a card again, and the bee will fly farther.','bee.hit':'Oops! The bee cannot fly there. Change the marked arrow.','bee.far':'The bee is not there yet. Add more arrows.','bee.miss':'The bee missed a flower.',
 'pnt.1':'Pour the paints so that every jar has only one colour.','pnt.no':'You can pour only onto the same colour or into an empty jar.',
 'sec.1':'Each number tells you how many squares in a row to colour.','sec.2':'Two numbers mean two groups of squares. There is an empty square between them.','sec.no':'Almost! Check the numbers that are still bright.',
 'cub.1':'How many blocks are there?','cub.2':'How many blocks are there? Remember the ones hiding under the others.','cub.3':'What does this building look like from above?','cub.no':'Count again, one tower at a time.','cub.no3':'Imagine you are a bird, looking down from above.'},
vi:{
 title:'Quyển vở thần kỳ',stickers:'Hình dán',sound:'Âm thanh',home:'Về quyển vở',level:'Cấp độ',listen:'Nghe',next:'Tiếp theo',again:'Chơi lại',harder:'Khó hơn',help:'Gợi ý',back:'Lùi một bước',clear:'Xóa hết',go:'Bay thôi!',
 g:{line:'Một nét vẽ',mir:'Tấm gương',bee:'Chú ong',pnt:'Lọ màu',sec:'Bức tranh bí mật',cub:'Khối gỗ'},
 s:{line:'Không nhấc bút lên',mir:'Tô nốt nửa kia',bee:'Xếp đường bay',pnt:'Phân loại màu',sec:'Các con số mách con',cub:'Tưởng tượng và đếm'},
 col:{r:'màu đỏ',o:'màu cam',y:'màu vàng',g:'màu xanh lá',b:'màu xanh dương',v:'màu tím',p:'màu hồng',n:'màu nâu',k:'màu đen'},
 up:'lên',down:'xuống',left:'sang trái',right:'sang phải',first:(a,b)=>`Không cần gợi ý, không sai: ${a} / ${b}`,
 yes1:'Đúng rồi!',yes2:'Đẹp quá!',yes3:'Con làm tuyệt lắm!',yes4:'Con giỏi lắm!',won:'Hoan hô! Con có thêm một hình dán mới!',all:'Con đã có đủ hình dán! Con thật tuyệt vời!',
 'line.1':'Con hãy vẽ cả hình bằng một nét. Đừng nhấc ngón tay lên và đừng đi hai lần trên một đường.','line.stuck':'Hết đường đi rồi. Con quay lại hoặc bắt đầu từ một chấm khác nhé.',
 'mir.1':'Con hãy tô nửa còn lại cho giống như trong gương.','mir.2':'Ở đây có hai tấm gương. Con hãy tô ba phần còn lại.','mir.no':'Gần đúng rồi! Con hãy nhìn những ô được đánh dấu.',
 'bee.1':'Con hãy giúp chú ong bay đến bông hoa. Con xếp các mũi tên rồi bấm nút màu xanh.','bee.2':'Con cho ong ghé hết các bông hoa trước, rồi bay đến hũ mật ong.','bee.3':'Chỉ có vài tấm thẻ thôi! Con bấm vào thẻ thêm lần nữa thì ong sẽ bay xa hơn.','bee.hit':'Ôi! Ong không bay qua đó được. Con hãy sửa mũi tên được đánh dấu.','bee.far':'Ong chưa bay đến nơi. Con thêm mũi tên nhé.','bee.miss':'Ong bỏ sót một bông hoa rồi.',
 'pnt.1':'Con hãy rót màu để mỗi lọ chỉ còn một màu.','pnt.no':'Con chỉ được rót lên cùng một màu hoặc vào lọ trống.',
 'sec.1':'Con số cho biết cần tô bao nhiêu ô liền nhau trong hàng hoặc cột đó.','sec.2':'Hai con số nghĩa là có hai nhóm ô. Ở giữa có ô trống.','sec.no':'Gần đúng rồi! Con hãy xem lại những con số còn sáng.',
 'cub.1':'Có bao nhiêu khối gỗ?','cub.2':'Có bao nhiêu khối gỗ? Con đừng quên những khối nằm ở bên dưới.','cub.3':'Nhìn từ trên xuống, công trình này trông như thế nào?','cub.no':'Con đếm lại từng cột nhé.','cub.no3':'Con hãy tưởng tượng mình là chú chim đang nhìn từ trên cao.'}};
// Вьетнамское название голос не произносит: вместо него записано приветствие «Chào con! Chúng mình cùng giải câu đố nhé!»
const SAID=['title','yes1','yes2','yes3','yes4','won','all'];
// Что получилось на рисунке и какие бывают наклейки
const NAMES={
 kite:['Это воздушный змей!','It is a kite!','Đây là cái diều!'],fish:['Это рыбка!','It is a fish!','Đây là con cá!'],star:['Это звезда!','It is a star!','Đây là ngôi sao!'],boat:['Это кораблик!','It is a boat!','Đây là chiếc thuyền!'],
 hourglass:['Это песочные часы!','It is an hourglass!','Đây là cái đồng hồ cát!'],house:['Это домик!','It is a house!','Đây là ngôi nhà!'],envelope:['Это конверт!','It is an envelope!','Đây là cái phong bì!'],tree:['Это ёлочка!','It is a fir tree!','Đây là cây thông!'],
 crown:['Это корона!','It is a crown!','Đây là cái vương miện!'],pentagon:['Это звезда в рамке!','It is a star in a frame!','Đây là ngôi sao trong khung!'],butterfly:['Это бабочка!','It is a butterfly!','Đây là con bướm!'],gem:['Это драгоценный камень!','It is a jewel!','Đây là viên đá quý!'],
 rocket:['Это ракета!','It is a rocket!','Đây là tên lửa!'],cat:['Это котик!','It is a cat!','Đây là con mèo!'],pattern:['Какой красивый узор!','What a beautiful pattern!','Hoa văn đẹp quá!'],heart:['Это сердечко!','It is a heart!','Đây là trái tim!'],
 mushroom:['Это грибок!','It is a mushroom!','Đây là cây nấm!'],flower:['Это цветочек!','It is a flower!','Đây là bông hoa!'],robot:['Это робот!','It is a robot!','Đây là con rô bốt!'],owl:['Это сова!','It is an owl!','Đây là con cú mèo!'],
 frog:['Это лягушка!','It is a frog!','Đây là con ếch!'],crab:['Это краб!','It is a crab!','Đây là con cua!'],cake:['Это торт!','It is a cake!','Đây là cái bánh kem!'],cup:['Это чашка!','It is a cup!','Đây là cái tách!'],
 duck:['Это уточка!','It is a duck!','Đây là con vịt!'],umbrella:['Это зонтик!','It is an umbrella!','Đây là cái ô!'],car:['Это машина!','It is a car!','Đây là chiếc ô tô!'],dog:['Это собака!','It is a dog!','Đây là con chó!'],
 rabbit:['Это зайчик!','It is a rabbit!','Đây là con thỏ!'],whale:['Это кит!','It is a whale!','Đây là con cá voi!'],
 fox:['Это лисичка!','It is a fox!','Đây là con cáo!'],panda:['Это панда!','It is a panda!','Đây là con gấu trúc!'],koala:['Это коала!','It is a koala!','Đây là con gấu túi!'],lion:['Это лев!','It is a lion!','Đây là con sư tử!'],
 unicorn:['Это единорог!','It is a unicorn!','Đây là con kỳ lân!'],dragon:['Это дракон!','It is a dragon!','Đây là con rồng!'],dinosaur:['Это динозавр!','It is a dinosaur!','Đây là con khủng long!'],parrot:['Это попугай!','It is a parrot!','Đây là con vẹt!'],
 ladybug:['Это божья коровка!','It is a ladybug!','Đây là con bọ rùa!'],strawberry:['Это клубничка!','It is a strawberry!','Đây là quả dâu tây!'],cupcake:['Это пирожное!','It is a cupcake!','Đây là cái bánh ngọt!'],rainbow:['Это радуга!','It is a rainbow!','Đây là cầu vồng!']};
Object.keys(NAMES).forEach(k=>['ru','en','vi'].forEach((l,i)=>{WORDS[l]['n.'+k]=NAMES[k][i]}));
