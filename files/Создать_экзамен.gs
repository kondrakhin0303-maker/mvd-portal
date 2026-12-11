// Экзамен ЦПП · ППС ГУ МВД РФ
// Запуск: script.google.com → Новый проект → вставить код → Run → createExam
function createExam() {
  var form = FormApp.create('Экзамен ЦПП · ППС ГУ МВД РФ');
  form.setIsQuiz(true);
  form.setCollectEmail(true);
  form.setDescription('Проверка знаний: 25 вопросов, по 2 балла. Проходной балл — 40 из 50. Начальник ППС ГУ МВД РФ, полковник полиции Кондр Турист Владимирович.');

  var q1 = form.addMultipleChoiceItem();
  q1.setTitle('1. С чего начинается любое обращение сотрудника к гражданину?');
  q1.setPoints(2);
  q1.setChoices([
    q1.createChoice('С требования документов', false),
    q1.createChoice('С представления: должность, звание, фамилия, причина', true),
    q1.createChoice('С проверки по базе', false),
    q1.createChoice('С предупреждения о силе', false),
  ]);
  q1.setFeedbackForCorrect(FormApp.createFeedback().setText('ФЗоП ст. 7 ч. 1: сотрудник обязан представиться и назвать причину.').build());

  var q2 = form.addMultipleChoiceItem();
  q2.setTitle('2. Как предъявляется служебное удостоверение?');
  q2.setPoints(2);
  q2.setChoices([
    q2.createChoice('Передать в руки гражданину', false),
    q2.createChoice('Показать развёрнутым, не отдавая в руки', true),
    q2.createChoice('Показать издалека закрытым', false),
    q2.createChoice('Не предъявлять никогда', false),
  ]);
  q2.setFeedbackForCorrect(FormApp.createFeedback().setText('ФЗоП ст. 7 ч. 1: развёрнутым, по требованию.').build());

  var q3 = form.addMultipleChoiceItem();
  q3.setTitle('3. Что обязательно при проверке документов?');
  q3.setPoints(2);
  q3.setChoices([
    q3.createChoice('Основание проверки', true),
    q3.createChoice('Согласие гражданина', false),
    q3.createChoice('Присутствие адвоката', false),
    q3.createChoice('Понятые', false),
  ]);
  q3.setFeedbackForCorrect(FormApp.createFeedback().setText('ФЗоП ст. 11: проверка допускается при наличии оснований.').build());

  var q4 = form.addMultipleChoiceItem();
  q4.setTitle('4. Отказ предъявить документы — это…');
  q4.setPoints(2);
  q4.setChoices([
    q4.createChoice('Не является нарушением', false),
    q4.createChoice('КоАП ст. 57: штраф 10 000 ₽ и доставление', true),
    q4.createChoice('УК ст. 41, розыск 1', false),
    q4.createChoice('КоАП ст. 6.1: 15 000 ₽', false),
  ]);
  q4.setFeedbackForCorrect(FormApp.createFeedback().setText('Новый КоАП: ст. 57, штраф 10 000 ₽.').build());

  var q5 = form.addMultipleChoiceItem();
  q5.setTitle('5. Какие основания задержания по УПК?');
  q5.setPoints(2);
  q5.setChoices([
    q5.createChoice('Только розыск', false),
    q5.createChoice('Застигнут при преступлении, указание очевидцев, следы, розыск', true),
    q5.createChoice('Только указание потерпевшего', false),
    q5.createChoice('Любое подозрение сотрудника', false),
  ]);
  q5.setFeedbackForCorrect(FormApp.createFeedback().setText('УПК ст. 28.').build());

  var q6 = form.addMultipleChoiceItem();
  q6.setTitle('6. Срок задержания без решения суда?');
  q6.setPoints(2);
  q6.setChoices([
    q6.createChoice('30 минут', false),
    q6.createChoice('1 час 30 минут', true),
    q6.createChoice('3 часа', false),
    q6.createChoice('24 часа', false),
  ]);
  q6.setFeedbackForCorrect(FormApp.createFeedback().setText('УПК ст. 28 ч. 1: до 1 часа 30 минут.').build());

  var q7 = form.addMultipleChoiceItem();
  q7.setTitle('7. Что входит в порядок задержания по УПК ст. 29?');
  q7.setPoints(2);
  q7.setChoices([
    q7.createChoice('Только наручники', false),
    q7.createChoice('Ограничение подвижности, представление, причина, права', true),
    q7.createChoice('Только доставление', false),
    q7.createChoice('Только протокол', false),
  ]);
  q7.setFeedbackForCorrect(FormApp.createFeedback().setText('УПК ст. 29 п. 1.').build());

  var q8 = form.addMultipleChoiceItem();
  q8.setTitle('8. Когда разъясняются права задержанному?');
  q8.setPoints(2);
  q8.setChoices([
    q8.createChoice('После допроса', false),
    q8.createChoice('До первого вопроса', true),
    q8.createChoice('После подписания протокола', false),
    q8.createChoice('Только по требованию адвоката', false),
  ]);
  q8.setFeedbackForCorrect(FormApp.createFeedback().setText('УПК ст. 29 п. 3.').build());

  var q9 = form.addMultipleChoiceItem();
  q9.setTitle('9. Сколько времени ждут защитника?');
  q9.setPoints(2);
  q9.setChoices([
    q9.createChoice('Ответ 1 минута, прибытие 3 минуты', false),
    q9.createChoice('Ответ 3 минуты, прибытие 5 минут', true),
    q9.createChoice('Ответ 5 минут, прибытие 10 минут', false),
    q9.createChoice('Не ждут вообще', false),
  ]);
  q9.setFeedbackForCorrect(FormApp.createFeedback().setText('УПК ст. 29 п. 4.').build());

  var q10 = form.addMultipleChoiceItem();
  q10.setTitle('10. Наручники применяются…');
  q10.setPoints(2);
  q10.setChoices([
    q10.createChoice('Всегда при задержании', false),
    q10.createChoice('При задержании, если есть основания опасаться нападения или побега', true),
    q10.createChoice('Только по приказу старшего', false),
    q10.createChoice('Только к лежачему', false),
  ]);
  q10.setFeedbackForCorrect(FormApp.createFeedback().setText('ФЗоП ст. 32 ч. 1.').build());

  var q11 = form.addMultipleChoiceItem();
  q11.setTitle('11. Первичный осмотр при задержании…');
  q11.setPoints(2);
  q11.setChoices([
    q11.createChoice('Заменяет полный досмотр', false),
    q11.createChoice('Проводится только для безопасности', true),
    q11.createChoice('Проводится без оснований', false),
    q11.createChoice('Запрещён', false),
  ]);
  q11.setFeedbackForCorrect(FormApp.createFeedback().setText('ФЗоП ст. 16: осмотр не заменяет процессуальный досмотр.').build());

  var q12 = form.addMultipleChoiceItem();
  q12.setTitle('12. Кто вправе присутствовать при беседе задержанного с защитником?');
  q12.setPoints(2);
  q12.setChoices([
    q12.createChoice('Никто, беседа наедине', true),
    q12.createChoice('Сотрудник', false),
    q12.createChoice('Понятые', false),
    q12.createChoice('Прокурор', false),
  ]);
  q12.setFeedbackForCorrect(FormApp.createFeedback().setText('УПК ст. 15: конфиденциальность.').build());

  var q13 = form.addMultipleChoiceItem();
  q13.setTitle('13. Доставление — это…');
  q13.setPoints(2);
  q13.setChoices([
    q13.createChoice('Принудительное перемещение в служебное помещение', true),
    q13.createChoice('Обыск', false),
    q13.createChoice('Задержание на 24 часа', false),
    q13.createChoice('Опрос', false),
  ]);
  q13.setFeedbackForCorrect(FormApp.createFeedback().setText('ФЗоП ст. 14.').build());

  var q14 = form.addMultipleChoiceItem();
  q14.setTitle('14. Когда задержанного помещают в КПЗ?');
  q14.setPoints(2);
  q14.setChoices([
    q14.createChoice('По любому подозрению', false),
    q14.createChoice('По действующему розыску', true),
    q14.createChoice('По решению патрульного', false),
    q14.createChoice('После штрафа', false),
  ]);
  q14.setFeedbackForCorrect(FormApp.createFeedback().setText('ФЗоП ст. 13 ч. 3.').build());

  var q15 = form.addMultipleChoiceItem();
  q15.setTitle('15. Срок оплаты административного штрафа?');
  q15.setPoints(2);
  q15.setChoices([
    q15.createChoice('1 день', false),
    q15.createChoice('3 дня', true),
    q15.createChoice('10 дней', false),
    q15.createChoice('30 дней', false),
  ]);
  q15.setFeedbackForCorrect(FormApp.createFeedback().setText('КоАП ст. 97: 3 дня.').build());

  var q16 = form.addMultipleChoiceItem();
  q16.setTitle('16. Что делать при отказе от подписи протокола?');
  q16.setPoints(2);
  q16.setChoices([
    q16.createChoice('Порвать протокол', false),
    q16.createChoice('Внести запись об отказе и заверить', true),
    q16.createChoice('Отпустить без протокола', false),
    q16.createChoice('Выписать второй штраф', false),
  ]);
  q16.setFeedbackForCorrect(FormApp.createFeedback().setText('УПК ст. 44 п. 7.').build());

  var q17 = form.addMultipleChoiceItem();
  q17.setTitle('17. Кража по УК РФ — это…');
  q17.setPoints(2);
  q17.setChoices([
    q17.createChoice('Ст. 18 ч. 1, розыск 2', true),
    q17.createChoice('Ст. 18 ч. 3, розыск 6', false),
    q17.createChoice('Ст. 22 ч. 1, розыск 2', false),
    q17.createChoice('Ст. 41, розыск 1', false),
  ]);
  q17.setFeedbackForCorrect(FormApp.createFeedback().setText('УК ст. 18 ч. 1.').build());

  var q18 = form.addMultipleChoiceItem();
  q18.setTitle('18. Разбой по УК РФ — это…');
  q18.setPoints(2);
  q18.setChoices([
    q18.createChoice('Ст. 18 ч. 1, розыск 2', false),
    q18.createChoice('Ст. 18 ч. 2, розыск 4', false),
    q18.createChoice('Ст. 18 ч. 3, розыск 6', true),
    q18.createChoice('Ст. 27 ч. 1, розыск 2', false),
  ]);
  q18.setFeedbackForCorrect(FormApp.createFeedback().setText('УК ст. 18 ч. 3.').build());

  var q19 = form.addMultipleChoiceItem();
  q19.setTitle('19. Открытое ношение оружия без оснований — это…');
  q19.setPoints(2);
  q19.setChoices([
    q19.createChoice('УК ст. 12.1 ч. 5, розыск 2', true),
    q19.createChoice('КоАП ст. 21', false),
    q19.createChoice('УК ст. 22', false),
    q19.createChoice('Не нарушение', false),
  ]);
  q19.setFeedbackForCorrect(FormApp.createFeedback().setText('УК ст. 12.1 ч. 5.').build());

  var q20 = form.addMultipleChoiceItem();
  q20.setTitle('20. Неподчинение представителю власти — это…');
  q20.setPoints(2);
  q20.setChoices([
    q20.createChoice('УК ст. 41, розыск 1', true),
    q20.createChoice('УК ст. 42, розыск 5', false),
    q20.createChoice('КоАП ст. 57', false),
    q20.createChoice('УК ст. 18', false),
  ]);
  q20.setFeedbackForCorrect(FormApp.createFeedback().setText('УК ст. 41.').build());

  var q21 = form.addMultipleChoiceItem();
  q21.setTitle('21. Что запрещено при применении палки ПР-73М?');
  q21.setPoints(2);
  q21.setChoices([
    q21.createChoice('Удары по конечностям', false),
    q21.createChoice('Удары по голове', true),
    q21.createChoice('Применение при сопротивлении', false),
    q21.createChoice('Предупреждение', false),
  ]);
  q21.setFeedbackForCorrect(FormApp.createFeedback().setText('ФЗоП ст. 32: без неоправданной боли, по голове нельзя.').build());

  var q22 = form.addMultipleChoiceItem();
  q22.setTitle('22. Когда нельзя применять электрошокер?');
  q22.setPoints(2);
  q22.setChoices([
    q22.createChoice('К водителю движущегося транспорта', true),
    q22.createChoice('К лежачему', false),
    q22.createChoice('К убегающему', false),
    q22.createChoice('К вооружённому', false),
  ]);
  q22.setFeedbackForCorrect(FormApp.createFeedback().setText('ФЗоП ст. 32 ч. 4.').build());

  var q23 = form.addMultipleChoiceItem();
  q23.setTitle('23. Что НЕ является основанием для стрельбы?');
  q23.setPoints(2);
  q23.setChoices([
    q23.createChoice('Угроза жизни', false),
    q23.createChoice('Освобождение заложника', false),
    q23.createChoice('Наличие розыска и бегство безоружного', true),
    q23.createChoice('Задержание вооружённого', false),
  ]);
  q23.setFeedbackForCorrect(FormApp.createFeedback().setText('ФЗоП ст. 33 ч. 3.').build());

  var q24 = form.addMultipleChoiceItem();
  q24.setTitle('24. Как накладывается жгут при артериальном кровотечении?');
  q24.setPoints(2);
  q24.setChoices([
    q24.createChoice('Ниже раны', false),
    q24.createChoice('Выше раны с записью времени', true),
    q24.createChoice('На рану', false),
    q24.createChoice('Не накладывается', false),
  ]);
  q24.setFeedbackForCorrect(FormApp.createFeedback().setText('ФЗоП ст. 5; жгут выше раны, время на жгуте.').build());

  var q25 = form.addMultipleChoiceItem();
  q25.setTitle('25. Сколько требований покинуть территорию по ФЗоТТ?');
  q25.setPoints(2);
  q25.setChoices([
    q25.createChoice('1', false),
    q25.createChoice('2', false),
    q25.createChoice('Не более 3 с интервалом 10 секунд', true),
    q25.createChoice('Бесконечно', false),
  ]);
  q25.setFeedbackForCorrect(FormApp.createFeedback().setText('ФЗоТТ ст. 3.2 ч. 1.').build());

  Logger.log('Форма создана: ' + form.getEditUrl());
  Logger.log('Ссылка для студентов: ' + form.getPublishedUrl());
}