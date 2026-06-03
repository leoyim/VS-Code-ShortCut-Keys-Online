export type Lang = 'en' | 'zh' | 'ja' | 'ko' | 'ru' | 'fr' | 'de';

export type ShortcutDef = {
  keys: string;
  desc: Record<Lang, string>;
};

export type SectionDef = {
  title: Record<Lang, string>;
  shortcuts: ShortcutDef[];
};

export type DataDef = {
  col1: SectionDef[];
  col2: SectionDef[];
  col3: SectionDef[];
};

const s = (
  keys: string,
  en: string, zh: string, ja: string, ko: string, ru: string, fr: string, de: string
): ShortcutDef => ({
  keys, desc: { en, zh, ja, ko, ru, fr, de }
});

const t = (en: string, zh: string, ja: string, ko: string, ru: string, fr: string, de: string): Record<Lang, string> => ({
  en, zh, ja, ko, ru, fr, de
});

export const shortcutData: DataDef = {
  col1: [
    {
      title: t('General', '常规', '一般', '일반', 'Общие', 'Général', 'Allgemein'),
      shortcuts: [
        s('Ctrl+Shift+P, F1', 'Show Command Palette', '显示命令面板', 'コマンドパレットを表示', '명령 팔레트 표시', 'Показать палитру команд', 'Afficher la palette de commandes', 'Befehlspalette anzeigen'),
        s('Ctrl+P', 'Quick Open, Go to File…', '快速打开，转到文件…', 'クイックオープン、ファイルへ移動…', '빠른 열기, 파일로 이동…', 'Быстрый поиск, Перейти к файлу…', 'Ouverture rapide, Aller au fichier…', 'Schnell öffnen, Gehe zu Datei…'),
        s('Ctrl+Shift+N', 'New window/instance', '新窗口/实例', '新しいウィンドウ/インスタンス', '새 창/인스턴스', 'Новое окно/экземпляр', 'Nouvelle fenêtre/instance', 'Neues Fenster/Instanz'),
        s('Ctrl+Shift+W', 'Close window/instance', '关闭窗口/实例', 'ウィンドウ/インスタンスを閉じる', '창/인스턴스 닫기', 'Закрыть окно/экземпляр', 'Fermer la fenêtre/instance', 'Fenster/Instanz schließen'),
        s('Ctrl+,', 'User Settings', '用户设置', 'ユーザー設定', '사용자 설정', 'Параметры пользователя', 'Paramètres utilisateur', 'Benutzereinstellungen'),
        s('Ctrl+K Ctrl+S', 'Keyboard Shortcuts', '键盘快捷键', 'キーボード ショートカット', '키보드 단축키', 'Сочетания клавиш', 'Raccourcis clavier', 'Tastenkombinationen'),
      ]
    },
    {
      title: t('Basic editing', '基本编辑', '基本的な編集', '기본 편집', 'Базовое редактирование', 'Édition de base', 'Grundlegende Bearbeitung'),
      shortcuts: [
        s('Ctrl+X', 'Cut line (empty selection)', '剪切当前行（未选中文本时）', '行を切り取り（未選択時）', '줄 잘라내기 (선택 안 함)', 'Вырезать строку (пустое выделение)', 'Couper la ligne (sélection vide)', 'Zeile ausschneiden (leere Auswahl)'),
        s('Ctrl+C', 'Copy line (empty selection)', '复制当前行（未选中文本时）', '行をコピー（未選択時）', '줄 복사 (선택 안 함)', 'Копировать строку (пустое выделение)', 'Copier la ligne (sélection vide)', 'Zeile kopieren (leere Auswahl)'),
        s('Alt+ ↑ / ↓', 'Move line up/down', '向上/向下移动行', '行を上/下に移動', '줄 위/아래로 이동', 'Переместить строку вверх/вниз', 'Déplacer la ligne vers le haut/bas', 'Zeile nach oben/unten verschieben'),
        s('Shift+Alt + ↓ / ↑', 'Copy line up/down', '向上/向下复制行', '行を上/下にコピー', '줄 위/아래로 복사', 'Копировать строку вверх/вниз', 'Copier la ligne vers le haut/bas', 'Zeile nach oben/unten kopieren'),
        s('Ctrl+Shift+K', 'Delete line', '删除行', '行を削除', '줄 삭제', 'Удалить строку', 'Supprimer la ligne', 'Zeile löschen'),
        s('Ctrl+Enter', 'Insert line below', '在下方插入行', '下に行を挿入', '아래에 줄 삽입', 'Вставить строку ниже', 'Insérer une ligne en dessous', 'Zeile unten einfügen'),
        s('Ctrl+Shift+Enter', 'Insert line above', '在上方插入行', '上に行を挿入', '위에 줄 삽입', 'Вставить строку выше', 'Insérer une ligne au-dessus', 'Zeile oben einfügen'),
        s('Ctrl+Shift+\\', 'Jump to matching bracket', '跳转到匹配的括号', '対応する括弧にジャンプ', '일치하는 괄호로 이동', 'Перейти к парной скобке', 'Aller à la parenthèse correspondante', 'Zur passenden Klammer springen'),
        s('Ctrl+] / [', 'Indent/outdent line', '增加/减少行缩进', '行のインデント/インデント解除', '줄 들여쓰기/내어쓰기', 'Увеличить/уменьшить отступ', 'Indenter/désindenter la ligne', 'Zeile einrücken/ausrücken'),
        s('Home / End', 'Go to beginning/end of line', '转到行首/行尾', '行の先頭/末尾へ移動', '줄의 처음/끝으로 이동', 'В начало/конец строки', 'Aller au début/à la fin de la ligne', 'Zum Anfang/Ende der Zeile gehen'),
        s('Ctrl+Home', 'Go to beginning of file', '转到文件开头', 'ファイルの先頭へ移動', '파일의 처음으로 이동', 'Перейти в начало файла', 'Aller au début du fichier', 'Zum Anfang der Datei gehen'),
        s('Ctrl+End', 'Go to end of file', '转到文件结尾', 'ファイルの末尾へ移動', '파일의 끝으로 이동', 'Перейти в конец файла', 'Aller à la fin du fichier', 'Zum Ende der Datei gehen'),
        s('Ctrl+↑ / ↓', 'Scroll line up/down', '向上/向下滚动一行', '1行上/下にスクロール', '한 줄 위/아래로 스크롤', 'Прокрутить на строку вверх/вниз', 'Faire défiler vers le haut/bas', 'Zeile nach oben/unten scrollen'),
        s('Alt+PgUp / PgDn', 'Scroll page up/down', '向上/向下滚动一页', '1ページ上/下にスクロール', '한 페이지 위/아래로 스크롤', 'Прокрутить на страницу вверх/вниз', 'Faire défiler la page vers le haut/bas', 'Seite nach oben/unten scrollen'),
        s('Ctrl+Shift+[', 'Fold (collapse) region', '折叠区域', '領域を折りたたむ', '영역 접기', 'Свернуть (сжать) область', 'Plier (réduire) la région', 'Bereich falten (ausblenden)'),
        s('Ctrl+Shift+]', 'Unfold (uncollapse) region', '展开区域', '領域を展開する', '영역 펴기', 'Развернуть область', 'Déplier (étendre) la région', 'Bereich entfalten'),
        s('Ctrl+K Ctrl+[', 'Fold (collapse) all subregions', '折叠所有子区域', 'すべてのサブ領域を折りたたむ', '모든 하위 영역 접기', 'Свернуть все подобласти', 'Plier toutes les sous-régions', 'Alle Unterbereiche falten'),
        s('Ctrl+K Ctrl+]', 'Unfold (uncollapse) all subregions', '展开所有子区域', 'すべてのサブ領域を展開する', '모든 하위 영역 펴기', 'Развернуть все подобласти', 'Déplier toutes les sous-régions', 'Alle Unterbereiche entfalten'),
        s('Ctrl+K Ctrl+0', 'Fold (collapse) all regions', '折叠所有区域', 'すべての領域を折りたたむ', '모든 영역 접기', 'Свернуть все области', 'Plier toutes les régions', 'Alle Bereiche falten'),
        s('Ctrl+K Ctrl+J', 'Unfold (uncollapse) all regions', '展开所有区域', 'すべての領域を展開する', '모든 영역 펴기', 'Развернуть все области', 'Déplier toutes les régions', 'Alle Bereiche entfalten'),
        s('Ctrl+K Ctrl+C', 'Add line comment', '添加行注释', '行コメントを追加', '줄 주석 추가', 'Добавить комментарий строки', 'Ajouter un commentaire de ligne', 'Zeilenkommentar hinzufügen'),
        s('Ctrl+K Ctrl+U', 'Remove line comment', '移除行注释', '行コメントを削除', '줄 주석 제거', 'Удалить комментарий строки', 'Supprimer le commentaire de ligne', 'Zeilenkommentar entfernen'),
        s('Ctrl+/', 'Toggle line comment', '切换行注释', '行コメントの切り替え', '줄 주석 토글', 'Переключить комментарий строки', 'Basculer le commentaire de ligne', 'Zeilenkommentar umschalten'),
        s('Shift+Alt+A', 'Toggle block comment', '切换块注释', 'ブロックコメントの切り替え', '블록 주석 토글', 'Переключить блочный комментарий', 'Basculer le commentaire de bloc', 'Blockkommentar umschalten'),
        s('Alt+Z', 'Toggle word wrap', '切换自动换行', '右端で折り返す', '자동 줄 바꿈 토글', 'Переключить перенос слов', 'Basculer le retour à la ligne automatique', 'Zeilenumbruch umschalten')
      ]
    },
    {
      title: t('Navigation', '导航', 'ナビゲーション', '탐색', 'Навигация', 'Navigation', 'Navigation'),
      shortcuts: [
        s('Ctrl+T', 'Show all Symbols', '显示所有符号', 'すべてのシンボルを表示', '모든 기호 표시', 'Показать все символы', 'Afficher tous les symboles', 'Alle Symbole anzeigen'),
        s('Ctrl+G', 'Go to Line...', '转到行...', '指定行へ移動...', '줄로 이동...', 'Перейти к строке...', 'Aller à la ligne...', 'Gehe zu Zeile...'),
        s('Ctrl+P', 'Go to File...', '转到文件...', 'ファイルへ移動...', '파일로 이동...', 'Перейти к файлу...', 'Aller au fichier...', 'Gehe zu Datei...'),
        s('Ctrl+Shift+O', 'Go to Symbol...', '转到符号...', 'シンボルへ移動...', '기호로 이동...', 'Перейти к символу...', 'Aller au symbole...', 'Gehe zu Symbol...'),
        s('Ctrl+Shift+M', 'Show Problems panel', '显示“问题”面板', '問題パネルを表示', '문제 패널 표시', 'Показать панель проблем', 'Afficher le panneau des problèmes', 'Problembereich anzeigen'),
        s('F8', 'Go to next error or warning', '转到下一个错误或警告', '次のエラーまたは警告へ移動', '다음 오류 또는 경고로 이동', 'Перейти к следующей ошибке или предупреждению', 'Aller à la prochaine erreur ou avertissement', 'Zum nächsten Fehler oder Warnung springen'),
        s('Shift+F8', 'Go to previous error or warning', '转到上一个错误或警告', '前のエラーまたは警告へ移動', '이전 오류 또는 경고로 이동', 'Перейти к предыдущей ошибке или предупреждению', "Aller à l'erreur ou avertissement précédent", 'Zur vorherigen Fehler oder Warnung springen'),
        s('Ctrl+Shift+Tab', 'Navigate editor group history', '导航编辑器组历史记录', 'エディターグループの履歴をナビゲート', '에디터 그룹 기록 탐색', 'Навигация по истории группы редакторов', "Naviguer dans l'historique du groupe d'éditeurs", 'Im Editor-Gruppenverlauf navigieren'),
        s('Alt+ ← / →', 'Go back / forward', '后退 / 前进', '戻る / 進む', '뒤로 / 앞으로', 'Назад / Вперед', 'Reculer / Avancer', 'Zurück / Vorwärts'),
        s('Ctrl+M', 'Toggle Tab moves focus', '切换 Tab 键移动焦点', 'Tabキーによるフォーカス移動の切り替え', 'Tab 키 포커스 이동 토글', 'Переключить перемещение фокуса клавишей Tab', 'Basculer le déplacement du focus avec Tab', 'Tab-Taste verschiebt Fokus umschalten')
      ]
    }
  ],
  col2: [
    {
      title: t('Search and replace', '搜索和替换', '検索と置換', '검색 및 바꾸기', 'Поиск и замена', 'Rechercher et remplacer', 'Suchen und Ersetzen'),
      shortcuts: [
        s('Ctrl+F', 'Find', '查找', '検索', '찾기', 'Найти', 'Rechercher', 'Suchen'),
        s('Ctrl+H', 'Replace', '替换', '置換', '바꾸기', 'Заменить', 'Remplacer', 'Ersetzen'),
        s('F3 / Shift+F3', 'Find next/previous', '查找下一个/上一个', '次/前を検索', '다음/이전 찾기', 'Найти следующее/предыдущее', 'Rechercher le suivant/précédent', 'Weitersuchen/Vorhersuchen'),
        s('Alt+Enter', 'Select all occurences of Find match', '选中查找到的所有匹配项', '検索に一致するすべてを選択', '찾은 항목 모두 선택', 'Выбрать все вхождения найденного', 'Sélectionner toutes les occurrences de la recherche', 'Alle Vorkommen des Suchtreffers auswählen'),
        s('Ctrl+D', 'Add selection to next Find match', '将下一个匹配项加入选中', '次の検索一致を選択に追加', '다음 찾은 항목을 선택 영역에 추가', 'Добавить следующее совпадение в выделение', 'Ajouter la sélection à la prochaine occurrence', 'Auswahl zum nächsten Suchtreffer hinzufügen'),
        s('Ctrl+K Ctrl+D', 'Move last selection to next Find match', '将最后一次选择移至下一个匹配项', '最後の選択を次の検索一致に移動', '마지막 선택 영역을 다음 찾은 항목으로 이동', 'Переместить последнее выделение к следующему совпадению', 'Déplacer la dernière sélection vers la prochaine occurrence', 'Letzte Auswahl zum nächsten Suchtreffer verschieben'),
        s('Alt+C / R / W', 'Toggle case-sensitive / regex / whole word', '切换 区分大小写/正则/全字匹配', '大文字小文字の区別/正規表現/完全一致の切り替え', '대소문자 구분 / 정규식 / 전체 단어 지정 토글', 'Переключить регистр / регулярное выражение / слово целиком', 'Basculer sensible à la casse / regex / mot entier', 'Umschalten Groß-/Kleinschreibung / Regex / Ganzes Wort')
      ]
    },
    {
      title: t('Multi-cursor and selection', '多光标和选择', 'マルチカーソルと選択', '다중 커서 및 선택', 'Множественные курсоры и выделение', 'Multicurseur et sélection', 'Multi-Cursor und Auswahl'),
      shortcuts: [
        s('Alt+Click', 'Insert cursor', '插入光标', 'カーソルを挿入', '커서 삽입', 'Вставить курсор', 'Insérer un curseur', 'Cursor einfügen'),
        s('Ctrl+Alt+ ↑ / ↓', 'Insert cursor above / below', '在上方 / 下方插入光标', '上 / 下にカーソルを挿入', '위 / 아래 커서 삽입', 'Вставить курсор выше / ниже', 'Insérer un curseur au-dessus / en dessous', 'Cursor oberhalb / unterhalb einfügen'),
        s('Ctrl+U', 'Undo last cursor operation', '撤销上一次光标操作', '最後のカーソル操作を元に戻す', '마지막 커서 작업 실행 취소', 'Отменить последнюю операцию с курсором', 'Annuler la dernière opération de curseur', 'Letzte Cursor-Aktion rückgängig machen'),
        s('Shift+Alt+I', 'Insert cursor at end of each line selected', '在所选的每一行末尾插入光标', '選択した各行の末尾にカーソルを挿入', '선택한 각 줄의 끝에 커서 삽입', 'Вставить курсор в конец каждой выделенной строки', 'Insérer un curseur à la fin de chaque ligne sélectionnée', 'Cursor am Ende jeder ausgewählten Zeile einfügen'),
        s('Ctrl+L', 'Select current line', '选择当前行', '現在の行を選択', '현재 줄 선택', 'Выделить текущую строку', 'Sélectionner la ligne courante', 'Aktuelle Zeile auswählen'),
        s('Ctrl+Shift+L', 'Select all occurrences of current selection', '选择当前选中文本的所有出现位置', '現在の選択対象のすべての出現箇所を選択', '현재 선택 항목의 모든 항목 선택', 'Выбрать все вхождения текущего выделения', 'Sélectionner toutes les occurrences de la sélection courante', 'Alle Vorkommen der aktuellen Auswahl auswählen'),
        s('Ctrl+F2', 'Select all occurrences of current word', '选择当前单词的所有出现位置', '現在の単語のすべての出現箇所を選択', '현재 단어의 모든 항목 선택', 'Выбрать все вхождения текущего слова', 'Sélectionner toutes les occurrences du mot courant', 'Alle Vorkommen des aktuellen Wortes auswählen'),
        s('Shift+Alt+→', 'Expand selection', '扩大选择范围', '選択範囲を拡大', '선택 영역 확장', 'Расширить выделение', 'Étendre la sélection', 'Auswahl erweitern'),
        s('Shift+Alt+←', 'Shrink selection', '缩小选择范围', '選択範囲を縮小', '선택 영역 축소', 'Сузить выделение', 'Réduire la sélection', 'Auswahl verkleinern'),
        s('Shift+Alt + (drag mouse)', 'Column (box) selection', '列（框）选择', '列（ボックス）選択', '열(상자) 선택', 'Блочное выделение', 'Sélection de colonne (boîte)', 'Spalten- (Block-) Auswahl'),
        s('Ctrl+Shift+Alt + (arrow key)', 'Column (box) selection', '列（框）选择', '列（ボックス）選択', '열(상자) 선택', 'Блочное выделение', 'Sélection de colonne (boîte)', 'Spalten- (Block-) Auswahl'),
        s('Ctrl+Shift+Alt +PgUp/PgDn', 'Column (box) selection page up/down', '列（框）选择向上/向下翻页', '列（ボックス）選択のページ上/下', '열(상자) 선택 페이지 위/아래', 'Блочное выделение на страницу вверх/вниз', 'Sélection de colonne (boîte) page vers le haut/bas', 'Spalten- (Block-) Auswahl Seite hoch/runter')
      ]
    },
    {
      title: t('Rich languages editing', '丰富的语言编辑', 'リッチ言語の編集', '풍부한 언어 편집', 'Расширенное редактирование', 'Édition de langages riches', 'Umfangreiche Sprachbearbeitung'),
      shortcuts: [
        s('Ctrl+Space, Ctrl+I', 'Trigger suggestion', '触发建议', '候補をトリガー', '제안 트리거', 'Вызвать подсказку', 'Déclencher la suggestion', 'Vorschlag auslösen'),
        s('Ctrl+Shift+Space', 'Trigger parameter hints', '触发参数提示', 'パラメーターのヒントをトリガー', '매개변수 힌트 트리거', 'Вызвать подсказки параметров', 'Déclencher les indices de paramètre', 'Parameterhinweise auslösen'),
        s('Shift+Alt+F', 'Format document', '格式化文档', 'ドキュメントのフォーマット', '문서 포맷', 'Форматировать документ', 'Formater le document', 'Dokument formatieren'),
        s('Ctrl+K Ctrl+F', 'Format selection', '格式化选定内容', '選択範囲のフォーマット', '선택 영역 포맷', 'Форматировать выделение', 'Formater la sélection', 'Auswahl formatieren'),
        s('F12', 'Go to Definition', '转到定义', '定義へ移動', '정의로 이동', 'Перейти к определению', 'Aller à la définition', 'Gehe zur Definition'),
        s('Alt+F12', 'Peek Definition', '预览定义', '定義をプレビュー', '정의 엿보기', 'Предпросмотр определения', 'Aperçu de la définition', 'Definition einsehen (Peek)'),
        s('Ctrl+K F12', 'Open Definition to the side', '在侧边打开定义', '横に定義を開く', '측면에 정의 열기', 'Открыть определение сбоку', 'Ouvrir la définition sur le côté', 'Definition an der Seite öffnen'),
        s('Ctrl+.', 'Quick Fix', '快速修复', 'クイックフィックス', '빠른 수정', 'Быстрое исправление', 'Correction rapide', 'Schnelle Aktion (Quick Fix)'),
        s('Shift+F12', 'Show References', '显示引用', '参照を表示', '참조 표시', 'Показать ссылки', 'Afficher les références', 'Verweise anzeigen'),
        s('F2', 'Rename Symbol', '重命名符号', 'シンボルの名前変更', '기호 이름 바꾸기', 'Переименовать символ', 'Renommer le symbole', 'Symbol umbenennen'),
        s('Ctrl+K Ctrl+X', 'Trim trailing whitespace', '删除尾随空格', '末尾の空白を削除', '후행 공백 다듬기', 'Удалить конечные пробелы', 'Couper les espaces de fin', 'Nachgestellte Leerzeichen entfernen'),
        s('Ctrl+K M', 'Change file language', '更改文件语言', 'ファイルの言語を変更', '파일 언어 변경', 'Изменить язык файла', 'Changer la langue du fichier', 'Dateisprache ändern')
      ]
    },
    {
      title: t('Editor management', '编辑器管理', 'エディターの管理', '에디터 관리', 'Управление редактором', 'Gestion de l\'éditeur', 'Editor-Verwaltung'),
      shortcuts: [
        s('Ctrl+F4, Ctrl+W', 'Close editor', '关闭编辑器', 'エディターを閉じる', '에디터 닫기', 'Закрыть редактор', 'Fermer l\'éditeur', 'Editor schließen'),
        s('Ctrl+K F', 'Close folder', '关闭文件夹', 'フォルダーを閉じる', '폴더 닫기', 'Закрыть папку', 'Fermer le dossier', 'Ordner schließen'),
        s('Ctrl+\\', 'Split editor', '拆分编辑器', 'エディターを分割', '에디터 분할', 'Разделить редактор', 'Fractionner l\'éditeur', 'Editor teilen'),
        s('Ctrl+ 1 / 2 / 3', 'Focus into 1st, 2nd or 3rd editor group', '聚焦到第 1、2 或 3 个编辑器组', '1番目/2番目/3番目のエディターグループにフォーカス', '첫 번째/두 번째/세 번째 에디터 그룹 포커스', 'Перейти к 1-й, 2-й или 3-й группе', 'Cibler le 1er, 2e ou 3e groupe', 'Fokus auf 1., 2. oder 3. Gruppe'),
        s('Ctrl+K Ctrl+ ←/→', 'Focus into previous/next editor group', '聚焦到上一个/下一个编辑器组', '前/次のエディターグループにフォーカス', '이전/다음 에디터 그룹에 포커스', 'Перейти к предыдущей/следующей группе', 'Cibler le groupe précédent/suivant', 'Fokus auf vorherige/nächste Gruppe'),
        s('Ctrl+Shift+PgUp / PgDn', 'Move editor left/right', '向左/向右移动编辑器', 'エディターを左/右に移動', '에디터 왼쪽/오른쪽으로 이동', 'Переместить редактор влево/вправо', 'Déplacer l\'éditeur vers la gauche/droite', 'Editor nach links/rechts verschieben'),
        s('Ctrl+K ← / →', 'Move active editor group', '移动活动编辑器组', 'アクティブなエディターグループを移動', '활성 에디터 그룹 이동', 'Переместить активную группу редакторов', 'Déplacer le groupe d\'éditeurs actif', 'Aktive Editorgruppe verschieben')
      ]
    }
  ],
  col3: [
    {
      title: t('File management', '文件管理', 'ファイル管理', '파일 관리', 'Управление файлами', 'Gestion des fichiers', 'Dateiverwaltung'),
      shortcuts: [
        s('Ctrl+N', 'New File', '新建文件', '新規ファイル', '새 파일', 'Новый файл', 'Nouveau fichier', 'Neue Datei'),
        s('Ctrl+O', 'Open File...', '打开文件...', 'ファイルを開く...', '파일 열기...', 'Открыть файл...', 'Ouvrir le fichier...', 'Datei öffnen...'),
        s('Ctrl+S', 'Save', '保存', '保存', '저장', 'Сохранить', 'Enregistrer', 'Speichern'),
        s('Ctrl+Shift+S', 'Save As...', '另存为...', '名前を付けて保存...', '다른 이름으로 저장...', 'Сохранить как...', 'Enregistrer sous...', 'Speichern unter...'),
        s('Ctrl+K S', 'Save All', '全部保存', 'すべて保存', '모두 저장', 'Сохранить все', 'Enregistrer tout', 'Alle speichern'),
        s('Ctrl+F4', 'Close', '关闭', '閉じる', '닫기', 'Закрыть', 'Fermer', 'Schließen'),
        s('Ctrl+K Ctrl+W', 'Close All', '全部关闭', 'すべて閉じる', '모두 닫기', 'Закрыть все', 'Fermer tout', 'Alle schließen'),
        s('Ctrl+Shift+T', 'Reopen closed editor', '重新打开已关闭的编辑器', '閉じたエディターを再度開く', '닫힌 에디터 다시 열기', 'Вновь открыть закрытый редактор', 'Rouvrir l\'éditeur fermé', 'Geschlossenen Editor wieder öffnen'),
        s('Ctrl+K Enter', 'Keep preview mode editor open', '保持预览模式编辑器打开', 'プレビューモードのエディターを開いたままにする', '미리보기 모드 에디터 열어두기', 'Оставить открытым режим предпросмотра', 'Garder l\'éditeur de prévisualisation ouvert', 'Vorschau-Editor geöffnet halten'),
        s('Ctrl+Tab', 'Open next', '打开下一个', '次を開く', '다음 열기', 'Открыть следующий', 'Ouvrir le suivant', 'Nächsten öffnen'),
        s('Ctrl+Shift+Tab', 'Open previous', '打开上一个', '前を開く', '이전 열기', 'Открыть предыдущий', 'Ouvrir le précédent', 'Vorherigen öffnen'),
        s('Ctrl+K P', 'Copy path of active file', '复制活动文件的路径', 'アクティブなファイルのパスをコピー', '활성 파일 경로 복사', 'Копировать путь активного файла', 'Copier le chemin du fichier actif', 'Pfad der aktiven Datei kopieren'),
        s('Ctrl+K R', 'Reveal active file in Explorer', '在资源管理器中显示活动文件', 'エクスプローラーでアクティブなファイルを表示', '탐색기에서 활성 파일 표시', 'Показать активный файл в проводнике', 'Révéler le fichier actif dans l\'explorateur', 'Aktive Datei im Explorer anzeigen'),
        s('Ctrl+K O', 'Show active file in new window/instance', '在新窗口/实例中显示活动文件', '新しいウィンドウ/インスタンスでアクティブなファイルを表示', '새 창/인스턴스에 활성 파일 표시', 'Показать файл в новом окне/экземпляре', 'Afficher le fichier dans une nouvelle fenêtre/instance', 'Aktive Datei in neuem Fenster/Instanz anzeigen')
      ]
    },
    {
      title: t('Display', '显示', '表示', '디스플레이', 'Отображение', 'Affichage', 'Anzeige'),
      shortcuts: [
        s('F11', 'Toggle full screen', '切换全屏', '全画面表示の切り替え', '전체 화면 토글', 'Переключить полноэкранный режим', 'Basculer en plein écran', 'Vollbild umschalten'),
        s('Shift+Alt+0', 'Toggle editor layout (horizontal/vertical)', '切换编辑器布局（水平/垂直）', 'エディターレイアウトの切り替え (水平/垂直)', '에디터 레이아웃 토글(가로/세로)', 'Переключить компоновку (горизонтально/вертикально)', 'Basculer la disposition (horizontal/vertical)', 'Editor-Layout umschalten (horizontal/vertikal)'),
        s('Ctrl+ = / -', 'Zoom in/out', '放大/缩小', 'ズームイン/ズームアウト', '확대/축소', 'Увеличить/Уменьшить масштаб', 'Zoom avant/arrière', 'Vergrößern/Verkleinern'),
        s('Ctrl+B', 'Toggle Sidebar visibility', '切换侧边栏可见性', 'サイドバーの表示/非表示を切り替え', '사이드바 표시 토글', 'Переключить видимость боковой панели', 'Basculer la visibilité de la barre latérale', 'Seitenleiste ein-/ausblenden'),
        s('Ctrl+Shift+E', 'Show Explorer / Toggle focus', '显示资源管理器/切换焦点', 'エクスプローラーを表示 / フォーカスの切り替え', '탐색기 표시 / 포커스 토글', 'Показать проводник / Переключить фокус', 'Afficher l\'explorateur / Basculer le focus', 'Explorer anzeigen / Fokus umschalten'),
        s('Ctrl+Shift+F', 'Show Search', '显示搜索', '検索を表示', '검색 표시', 'Показать поиск', 'Afficher la recherche', 'Suche anzeigen'),
        s('Ctrl+Shift+G', 'Show Source Control', '显示源代码管理', 'ソース管理を表示', '소스 컨트롤 표시', 'Показать систему управления версиями', 'Afficher le contrôle de source', 'Quellcodeverwaltung anzeigen'),
        s('Ctrl+Shift+D', 'Show Debug', '显示调试', 'デバッグを表示', '디버그 표시', 'Показать отладку', 'Afficher le débogage', 'Debug anzeigen'),
        s('Ctrl+Shift+X', 'Show Extensions', '显示扩展', '拡張機能を表示', '확장 표시', 'Показать расширения', 'Afficher les extensions', 'Erweiterungen anzeigen'),
        s('Ctrl+Shift+H', 'Replace in files', '在文件中替换', 'ファイル内を置換', '파일에서 바꾸기', 'Заменить в файлах', 'Remplacer dans les fichiers', 'In Dateien ersetzen'),
        s('Ctrl+Shift+J', 'Toggle Search details', '切换搜索详细信息', '検索の詳細を切り替え', '검색 옵션 토글', 'Переключить детали поиска', 'Basculer les détails de la recherche', 'Suchdetails umschalten'),
        s('Ctrl+Shift+U', 'Show Output panel', '显示输出面板', '出力パネルを表示', '출력 패널 표시', 'Показать панель вывода', 'Afficher le panneau de sortie', 'Ausgabebereich anzeigen'),
        s('Ctrl+Shift+V', 'Open Markdown preview', '打开 Markdown 预览', 'Markdown プレビューを開く', '마크다운 미리보기 열기', 'Открытие предпросмотра Markdown', 'Ouvrir l\'aperçu Markdown', 'Markdown-Vorschau öffnen'),
        s('Ctrl+K V', 'Open Markdown preview to the side', '在侧边打开 Markdown 预览', '横に Markdown プレビューを開く', '측면에 마크다운 미리보기 열기', 'Открыть предпросмотр Markdown сбоку', 'Ouvrir l\'aperçu Markdown sur le côté', 'Markdown-Vorschau an der Seite öffnen'),
        s('Ctrl+K Z', 'Zen Mode (Esc Esc to exit)', '禅模式（按 Esc Esc 退出）', 'Zenモード (Esc Escで終了)', 'Zen 모드 (Esc Esc 눌러 종료)', 'Режим дзен (Esc Esc для выхода)', 'Mode Zen (Esc Esc pour quitter)', 'Zen-Modus (Esc Esc zum Beenden)')
      ]
    },
    {
      title: t('Debug', '调试', 'デバッグ', '디버그', 'Отладка', 'Débogage', 'Debuggen'),
      shortcuts: [
        s('F9', 'Toggle breakpoint', '切换断点', 'ブレークポイントを切り替え', '중단점 토글', 'Переключить точку останова', 'Basculer le point d\'arrêt', 'Haltepunkt umschalten'),
        s('F5', 'Start/Continue', '开始/继续', '開始/続行', '시작/계속', 'Начать/Продолжить', 'Démarrer/Continuer', 'Starten/Fortsetzen'),
        s('Shift+F5', 'Stop', '停止', '停止', '중지', 'Остановить', 'Arrêter', 'Stoppen'),
        s('F11 / Shift+F11', 'Step into/out', '单步跳入/跳出', 'ステップイン/ステップアウト', '단계 안으로/밖으로', 'Шаг с заходом/выходом', 'Pas à pas entrant/sortant', 'Einzelschritt hinein/heraus'),
        s('F10', 'Step over', '单步跳过', 'ステップオーバー', '단계 뛰어넘기', 'Шаг с обходом', 'Pas à pas principal', 'Einzelschritt überspringen'),
        s('Ctrl+K Ctrl+I', 'Show hover', '显示悬停信息', 'ホバーを表示', '가리키기 표시', 'Показать информацию при наведении', 'Afficher le survol', 'Hover-Informationen anzeigen')
      ]
    },
    {
      title: t('Integrated terminal', '集成终端', '統合ターミナル', '통합 터미널', 'Встроенный терминал', 'Terminal intégré', 'Integriertes Terminal'),
      shortcuts: [
        s('Ctrl+`', 'Show integrated terminal', '显示集成终端', '統合ターミナルを表示', '통합 터미널 표시', 'Показать встроенный терминал', 'Afficher le terminal intégré', 'Integriertes Terminal anzeigen'),
        s('Ctrl+Shift+`', 'Create new terminal', '创建新终端', '新しいターミナルを作成', '새 터미널 만들기', 'Создать новый терминал', 'Créer un nouveau terminal', 'Neues Terminal erstellen'),
        s('Ctrl+C', 'Copy selection', '复制选定内容', '選択範囲をコピー', '선택 영역 복사', 'Копировать выделение', 'Copier la sélection', 'Auswahl kopieren'),
        s('Ctrl+V', 'Paste into active terminal', '粘贴到活动终端', 'アクティブなターミナルに貼り付け', '활성 터미널에 붙여넣기', 'Вставить в активный терминал', 'Coller dans le terminal actif', 'In aktives Terminal einfügen'),
        s('Ctrl+↑ / ↓', 'Scroll up/down', '向上/向下滚动', '上/下にスクロール', '위/아래로 스크롤', 'Прокрутить вверх/вниз', 'Faire défiler vers le haut/bas', 'Nach oben/unten scrollen'),
        s('Shift+PgUp / PgDn', 'Scroll page up/down', '向上/向下滚动一页', '1ページ上/下にスクロール', '페이지 위/아래로 스크롤', 'Прокрутить страницу вверх/вниз', 'Faire défiler la page vers le haut/bas', 'Seite nach oben/unten scrollen'),
        s('Ctrl+Home / End', 'Scroll to top/bottom', '滚动到顶部/底部', '一番上/下にスクロール', '맨 위/아래로 스크롤', 'Прокрутить в начало/конец', 'Faire défiler tout en haut/en bas', 'Ganz nach oben/unten scrollen')
      ]
    }
  ]
};
