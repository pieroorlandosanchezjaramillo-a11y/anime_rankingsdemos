
'use strict';
// order: en, it, es, pt, ja
const L = {
'settings.title':[`Settings`,`Impostazioni`,`Ajustes`,`Definições`,`設定`],
'cal.monthprev':[`Previous month`,`Mese precedente`,`Mes anterior`,`Mês anterior`,`前の月`],
'cal.monthnext':[`Next month`,`Mese successivo`,`Mes siguiente`,`Próximo mês`,`次の月`],
'rev.translate':[`Translate`,`Traduci`,`Traducir`,`Traduzir`,`翻訳`],
'rev.original':[`Show original`,`Mostra originale`,`Ver original`,`Mostrar original`,`原文を表示`],
'rev.translating':[`Translating…`,`Traduzione in corso…`,`Traduciendo…`,`A traduzir…`,`翻訳中…`],
'rev.translatefail':[`Translation unavailable. Try again later.`,`Traduzione non disponibile. Riprova più tardi.`,`Traducción no disponible. Inténtalo más tarde.`,`Tradução indisponível. Tenta novamente mais tarde.`,`翻訳できません。後でもう一度お試しください。`],
'rev.autonote':[`Automatic translation; review text is sent to an external translation service.`,`Traduzione automatica: il testo della recensione viene inviato a un servizio di traduzione esterno.`,`Traducción automática: el texto de la reseña se envía a un servicio externo.`,`Tradução automática: o texto da crítica é enviado para um serviço externo.`,`自動翻訳です。レビュー本文は外部翻訳サービスに送信されます。`],
'rev.remove':[`Remove search`,`Elimina ricerca`,`Eliminar búsqueda`,`Remover pesquisa`,`検索を削除`],
'prof.nickname':[`Nickname`,`Nickname`,`Apodo`,`Alcunha`,`ニックネーム`],
'prof.nickname.ph':[`Your nickname`,`Il tuo nickname`,`Tu apodo`,`A tua alcunha`,`ニックネーム`],
'prof.avatar':[`Choose profile image`,`Scegli immagine profilo`,`Elegir imagen de perfil`,`Escolher imagem de perfil`,`プロフィール画像を選択`],
'prof.saved':[`Profile saved`,`Profilo salvato`,`Perfil guardado`,`Perfil guardado`,`プロフィールを保存しました`],
'country.title':[`Country / time zone`,`Paese / fuso orario`,`País / zona horaria`,`País / fuso horário`,`国 / タイムゾーン`],
'country.desc':[`Used for calendar dates and airing times. Countries with multiple time zones offer a representative city.`,`Usato per date e orari del calendario. Per i Paesi con più fusi è indicata una città di riferimento.`,`Se usa para las fechas y horas del calendario. En países con varias zonas se indica una ciudad de referencia.`,`Usado para datas e horários do calendário. Para países com vários fusos, é indicada uma cidade de referência.`,`カレンダーの日付と放送時刻に使用します。複数のタイムゾーンがある国では代表都市を選択します。`],
'country.device':[`Use device time zone`,`Usa il fuso del dispositivo`,`Usar la zona del dispositivo`,`Usar o fuso do dispositivo`,`端末のタイムゾーンを使用`],
'cal.link.title':[`Add as a season`,`Aggiungi come stagione`,`Añadir como temporada`,`Adicionar como temporada`,`シーズンとして追加`],
'cal.link.parent':[`Existing anime card`,`Scheda anime esistente`,`Ficha de anime existente`,`Ficha de anime existente`,`既存のアニメカード`],
'cal.link.add':[`Add season`,`Aggiungi stagione`,`Añadir temporada`,`Adicionar temporada`,`シーズンを追加`],
'cal.link.create':[`Create card`,`Crea scheda`,`Crear ficha`,`Criar ficha`,`カードを作成`],
'cal.link.none':[`Create a new card`,`Crea una nuova scheda`,`Crear una ficha nueva`,`Criar uma ficha nova`,`新しいカードを作成`],
'cal.link.done':[`Season added to {title}.`,`Stagione aggiunta a {title}.`,`Temporada añadida a {title}.`,`Temporada adicionada a {title}.`,`{title} にシーズンを追加しました。`],
'cal.link.failed':[`Could not save the season.`,`Impossibile salvare la stagione.`,`No se pudo guardar la temporada.`,`Não foi possível guardar a temporada.`,`シーズンを保存できませんでした。`],
'eyebrow':[`Your personal list`,`La tua lista personale`,`Tu lista personal`,`A tua lista pessoal`,`あなただけのリスト`],
'help':[`Tutorial`,`Tutorial`,`Tutorial`,`Tutorial`,`チュートリアル`],
'aria.sections':[`Sections`,`Sezioni`,`Secciones`,`Secções`,`セクション`],
'aria.nav':[`Navigation`,`Navigazione`,`Navegación`,`Navegação`,`ナビゲーション`],
'aria.status':[`Status`,`Stato`,`Estado`,`Estado`,`ステータス`],
'aria.genre':[`Genre`,`Genere`,`Género`,`Género`,`ジャンル`],
'aria.sort':[`Sort`,`Ordina`,`Ordenar`,`Ordenar`,`並べ替え`],
'nav.ranking':[`Ranking`,`Classifica`,`Ranking`,`Ranking`,`ランキング`],
'nav.library':[`Library`,`Libreria`,`Biblioteca`,`Biblioteca`,`ライブラリ`],
'nav.calendar':[`Calendar`,`Calendario`,`Calendario`,`Calendário`,`カレンダー`],
'nav.profile':[`Profile`,`Profilo`,`Perfil`,`Perfil`,`プロフィール`],
'search.ph':[`Search an anime in the ranking…`,`Cerca un anime nella classifica…`,`Busca un anime en el ranking…`,`Procura um anime no ranking…`,`ランキング内のアニメを検索…`],
'search.aria':[`Search anime`,`Cerca anime`,`Buscar anime`,`Procurar anime`,`アニメを検索`],
'search.meta':[`Search a title to open its tier.`,`Cerca un titolo per aprire la sua fascia.`,`Busca un título para abrir su nivel.`,`Procura um título para abrir o seu nível.`,`タイトルを検索すると、そのティアが開きます。`],
'add.btn':[`＋ Add anime`,`＋ Aggiungi anime`,`＋ Añadir anime`,`＋ Adicionar anime`,`＋ アニメを追加`],
'tb.prompt':[`Prompt`,`Prompt`,`Prompt`,`Prompt`,`プロンプト`],
'tb.prompt.t':[`Copy the full prompt`,`Copia il prompt completo`,`Copiar el prompt completo`,`Copiar o prompt completo`,`プロンプト全体をコピー`],
'tb.colors':[`Colors`,`Colori`,`Colores`,`Cores`,`色`],
'tb.undo':[`Undo`,`Annulla`,`Deshacer`,`Desfazer`,`元に戻す`],
'tb.clear':[`Clear`,`Svuota`,`Vaciar`,`Limpar`,`クリア`],
'tb.tools':[`Tools`,`Strumenti`,`Herramientas`,`Ferramentas`,`ツール`],
'tb.collapse':[`Collapse all`,`Comprimi tutte`,`Contraer todos`,`Recolher todos`,`すべて閉じる`],
'tb.expand':[`Expand all`,`Espandi tutte`,`Expandir todos`,`Expandir todos`,`すべて開く`],
'tb.collapse.t':[`Collapse all tiers`,`Comprimi tutte le fasce`,`Contraer todos los niveles`,`Recolher todos os níveis`,`すべてのティアを閉じる`],
'tb.expand.t':[`Expand all tiers`,`Espandi tutte le fasce`,`Expandir todos los niveles`,`Expandir todos os níveis`,`すべてのティアを開く`],
'tb.colors.on':[`Turn colors on`,`Attiva i colori`,`Activar colores`,`Ativar cores`,`色をオンにする`],
'tb.colors.off':[`Turn colors off`,`Disattiva i colori`,`Desactivar colores`,`Desativar cores`,`色をオフにする`],
'lib.search.ph':[`Search your entries…`,`Cerca tra le tue schede…`,`Busca entre tus fichas…`,`Procura nas tuas fichas…`,`エントリーを検索…`],
'lib.search.aria':[`Search the library`,`Cerca nella libreria`,`Buscar en la biblioteca`,`Procurar na biblioteca`,`ライブラリを検索`],
'lib.new':[`＋ New entry`,`＋ Nuova scheda`,`＋ Nueva ficha`,`＋ Nova ficha`,`＋ 新規エントリー`],
'lib.meta':[`Search your entries by title. To add a new anime use “New entry”.`,`Cerca le tue schede per titolo. Per aggiungere un nuovo anime usa “Nuova scheda”.`,`Busca tus fichas por título. Para añadir un anime nuevo usa “Nueva ficha”.`,`Procura as tuas fichas por título. Para adicionar um novo anime usa “Nova ficha”.`,`タイトルでエントリーを検索します。新しいアニメは「新規エントリー」から追加してください。`],
'st.all':[`All statuses`,`Tutti gli stati`,`Todos los estados`,`Todos os estados`,`すべてのステータス`],
'st.none':[`No status`,`Nessuno stato`,`Sin estado`,`Sem estado`,`ステータスなし`],
'status.todo':[`To watch`,`Da guardare`,`Por ver`,`Para ver`,`視聴予定`],
'status.watching':[`Watching`,`In corso`,`Viendo`,`A ver`,`視聴中`],
'status.done':[`Completed`,`Completato`,`Completado`,`Concluído`,`視聴済み`],
'status.dropped':[`Dropped`,`Abbandonato`,`Abandonado`,`Abandonado`,`視聴中断`],
'genre.all':[`All genres`,`Tutti i generi`,`Todos los géneros`,`Todos os géneros`,`すべてのジャンル`],
'sort.recent':[`Most recent`,`Più recenti`,`Más recientes`,`Mais recentes`,`新しい順`],
'sort.title':[`Title A–Z`,`Titolo A–Z`,`Título A–Z`,`Título A–Z`,`タイトル順`],
'sort.rating':[`Rating`,`Voto`,`Nota`,`Nota`,`評価順`],
'cal.prev':[`Previous week`,`Settimana precedente`,`Semana anterior`,`Semana anterior`,`前の週`],
'cal.next':[`Next week`,`Settimana successiva`,`Semana siguiente`,`Semana seguinte`,`次の週`],
'cal.today':[`Today`,`Oggi`,`Hoy`,`Hoje`,`今日`],
'cal.all':[`All anime`,`Tutti gli anime`,`Todos los anime`,`Todos os anime`,`すべてのアニメ`],
'cal.mine':[`Only mine`,`Solo i miei`,`Solo los míos`,`Só os meus`,`自分のみ`],
'prof.title':[`Your profile`,`Il tuo profilo`,`Tu perfil`,`O teu perfil`,`あなたのプロフィール`],
'settings.open':[`Settings`,`Impostazioni`,`Ajustes`,`Definições`,`設定`],
'back':[`← Back`,`← Indietro`,`← Atrás`,`← Voltar`,`← 戻る`],
'back.plain':[`Back`,`Indietro`,`Atrás`,`Voltar`,`戻る`],
'field.title':[`Title`,`Titolo`,`Título`,`Título`,`タイトル`],
'field.status':[`Status`,`Stato`,`Estado`,`Estado`,`ステータス`],
'field.rating':[`Rating`,`Voto`,`Nota`,`Nota`,`評価`],
'field.review':[`Review`,`Recensione`,`Reseña`,`Crítica`,`レビュー`],
'field.notes':[`Private notes`,`Note private`,`Notas privadas`,`Notas privadas`,`個人メモ`],
'field.tier':[`Tier`,`Fascia`,`Nivel`,`Nível`,`ティア`],
'ent.title.ph':[`Type a title to find covers`,`Scrivi un titolo per trovare le copertine`,`Escribe un título para buscar portadas`,`Escreve um título para encontrar capas`,`タイトルを入力するとカバーを探します`],
'ent.findcover':[`Find cover`,`Trova copertina`,`Buscar portada`,`Procurar capa`,`カバーを探す`],
'ent.upload':[`Upload cover`,`Carica copertina`,`Subir portada`,`Carregar capa`,`カバーをアップロード`],
'ent.removecover':[`Remove cover`,`Rimuovi copertina`,`Quitar portada`,`Remover capa`,`カバーを削除`],
'ent.none':[`None`,`Nessuno`,`Ninguno`,`Nenhum`,`なし`],
'ent.norating':[`No rating`,`Nessun voto`,`Sin nota`,`Sem nota`,`評価なし`],
'ent.genres':[`Genres`,`Generi`,`Géneros`,`Géneros`,`ジャンル`],
'ent.addgenres':[`Add genres`,`Aggiungi generi`,`Añadir géneros`,`Adicionar géneros`,`ジャンルを追加`],
'ent.othergenre':[`Other genre`,`Altro genere`,`Otro género`,`Outro género`,`その他のジャンル`],
'ent.seasons':[`Seasons`,`Stagioni`,`Temporadas`,`Temporadas`,`シーズン`],
'ent.addseason':[`+ Add season`,`+ Aggiungi stagione`,`+ Añadir temporada`,`+ Adicionar temporada`,`+ シーズンを追加`],
'ent.findseasons':[`Find seasons online`,`Trova le stagioni online`,`Buscar temporadas en línea`,`Procurar temporadas online`,`オンラインでシーズンを探す`],
'ent.animename':[`Anime name`,`Nome dell’anime`,`Nombre del anime`,`Nome do anime`,`アニメ名`],
'add':[`Add`,`Aggiungi`,`Añadir`,`Adicionar`,`追加`],
'search':[`Search`,`Cerca`,`Buscar`,`Procurar`,`検索`],
'delete':[`Delete`,`Elimina`,`Eliminar`,`Eliminar`,`削除`],
'cancel':[`Cancel`,`Annulla`,`Cancelar`,`Cancelar`,`キャンセル`],
'save':[`Save`,`Salva`,`Guardar`,`Guardar`,`保存`],
'sd.lang':[`Interface language`,`Lingua dell’interfaccia`,`Idioma de la interfaz`,`Idioma da interface`,`表示言語`],
'sd.theme':[`Light or dark`,`Chiaro o scuro`,`Claro u oscuro`,`Claro ou escuro`,`ライト／ダーク`],
'sd.colors':[`Colors of the tiers`,`Colori delle fasce`,`Colores de las franjas`,`Cores das faixas`,`ティアの色`],
'sd.prompt':[`Text copied with the ranking`,`Testo copiato con la classifica`,`Texto copiado con el ranking`,`Texto copiado com o ranking`,`ランキングと一緒にコピーするテキスト`],
'sd.titles':[`All titles in one list`,`Tutti i titoli in un elenco`,`Todos los títulos en una lista`,`Todos os títulos numa lista`,`全タイトルの一覧`],
'sd.hist':[`Restore the last changes`,`Ripristina le ultime modifiche`,`Restaura los últimos cambios`,`Repõe as últimas alterações`,`直近の変更を元に戻す`],
'sd.country':[`Time zone for the calendar`,`Fuso orario del calendario`,`Zona horaria del calendario`,`Fuso horário do calendário`,`カレンダーのタイムゾーン`],
'sd.online':[`Online catalog and 18+ content`,`Catalogo online e contenuti 18+`,`Catálogo online y contenido 18+`,`Catálogo online e conteúdo 18+`,`オンラインカタログと18+`],
'sd.backup':[`Download or load your data`,`Scarica o carica i tuoi dati`,`Descarga o carga tus datos`,`Descarrega ou carrega os teus dados`,`データの保存と読み込み`],
'sd.maint':[`Clear ranking or library`,`Svuota classifica o libreria`,`Vaciar ranking o biblioteca`,`Limpar ranking ou biblioteca`,`ランキングやライブラリを消去`],
'sd.tutorial':[`Start the guided tour`,`Avvia la visita guidata`,`Inicia el recorrido guiado`,`Inicia a visita guiada`,`ガイドツアーを開始`],
'sd.how':[`Tiers and cascade explained`,`Fasce e cascata spiegate`,`Franjas y cascada explicadas`,`Faixas e cascata explicadas`,`ティアとカスケードの説明`],
'sd.shortcuts':[`Keys and gestures`,`Tasti e gesti`,`Teclas y gestos`,`Teclas e gestos`,`キーとジェスチャー`],
'set.search.ph':[`Search settings`,`Cerca nelle impostazioni`,`Buscar en ajustes`,`Pesquisar nas definições`,`設定を検索`],
'set.search.none':[`No settings found.`,`Nessuna impostazione trovata.`,`No se encontraron ajustes.`,`Nenhuma definição encontrada.`,`設定が見つかりません。`],
'disc.genres':[`Genres`,`Generi`,`Géneros`,`Géneros`,`ジャンル`],
'disc.genres.title':[`Choose a genre`,`Scegli un genere`,`Elige un género`,`Escolhe um género`,`ジャンルを選ぶ`],
'rev.rest':[`Translate the rest`,`Traduci il resto`,`Traducir el resto`,`Traduzir o resto`,`残りを翻訳`],
'rev.quota':[`Daily free translation limit reached. Try again tomorrow.`,`Limite giornaliero gratuito di traduzioni raggiunto. Riprova domani.`,`Se alcanzó el límite diario gratuito de traducciones. Inténtalo mañana.`,`Limite diário gratuito de traduções atingido. Tenta amanhã.`,`本日の無料翻訳の上限に達しました。明日もう一度お試しください。`],
'set.look':[`Appearance`,`Aspetto`,`Apariencia`,`Aparência`,`外観`],
'set.tools':[`Tools`,`Strumenti`,`Herramientas`,`Ferramentas`,`ツール`],
'set.data':[`Data`,`Dati`,`Datos`,`Dados`,`データ`],
'set.about':[`Info`,`Info`,`Info`,`Info`,`情報`],
'set.personal':[`Personalization`,`Personalizzazione`,`Personalización`,`Personalização`,`カスタマイズ`],
'set.personal.desc':[`Language, theme and tier colors.`,`Lingua, tema e colori delle fasce.`,`Idioma, tema y colores de los niveles.`,`Idioma, tema e cores dos níveis.`,`言語、テーマ、ティアの色。`],
'set.catalog':[`Catalog and calendar`,`Catalogo e calendario`,`Catálogo y calendario`,`Catálogo e calendário`,`カタログとカレンダー`],
'set.catalog.desc':[`Online search, content filters and airing time zone.`,`Ricerca online, filtri dei contenuti e fuso orario delle uscite.`,`Búsqueda en línea, filtros de contenido y zona horaria.`,`Pesquisa online, filtros de conteúdo e fuso horário.`,`オンライン検索、コンテンツフィルター、放送時間帯。`],
'set.tools2':[`Ranking tools`,`Strumenti della classifica`,`Herramientas del ranking`,`Ferramentas do ranking`,`ランキングツール`],
'set.tools2.desc':[`Prompt, title list and change history.`,`Prompt, elenco dei titoli e cronologia delle modifiche.`,`Prompt, lista de títulos e historial de cambios.`,`Prompt, lista de títulos e histórico de alterações.`,`プロンプト、タイトル一覧、変更履歴。`],
'set.storage':[`Data and backups`,`Dati e backup`,`Datos y copias`,`Dados e cópias`,`データとバックアップ`],
'set.storage.desc':[`Export, restore and maintenance.`,`Esportazione, ripristino e manutenzione.`,`Exportación, restauración y mantenimiento.`,`Exportação, restauro e manutenção.`,`エクスポート、復元、メンテナンス。`],
'set.guide':[`Guide and information`,`Guida e informazioni`,`Guía e información`,`Guia e informações`,`ガイドと情報`],
'set.guide.desc':[`Tutorial, rules and keyboard shortcuts.`,`Tutorial, regole e scorciatoie.`,`Tutorial, reglas y atajos.`,`Tutorial, regras e atalhos.`,`チュートリアル、ルール、ショートカット。`],
'cal.weeklabel':[`WEEK OF`,`SETTIMANA DI`,`SEMANA DEL`,`SEMANA DE`,`週`],
'cal.filterlabel':[`SHOW`,`MOSTRA`,`MOSTRAR`,`MOSTRAR`,`表示`],
'cal.selectday':[`Choose a day`,`Scegli un giorno`,`Elige un día`,`Escolhe um dia`,`日付を選択`],
'lang.title':[`Language`,`Lingua`,`Idioma`,`Idioma`,`言語`],
'lang.desc':[`Interface language. Anime titles are never translated.`,`Lingua dell’interfaccia. I titoli degli anime non vengono mai tradotti.`,`Idioma de la interfaz. Los títulos de los anime nunca se traducen.`,`Idioma da interface. Os títulos dos anime nunca são traduzidos.`,`インターフェースの言語です。アニメのタイトルは翻訳されません。`],
'theme.title':[`Theme`,`Tema`,`Tema`,`Tema`,`テーマ`],
'theme.desc':[`Light or dark. Your choice is included in the backup.`,`Chiaro o scuro. La tua scelta è inclusa nel backup.`,`Claro u oscuro. Tu elección se incluye en la copia de seguridad.`,`Claro ou escuro. A tua escolha é incluída na cópia de segurança.`,`ライトまたはダーク。選択はバックアップに含まれます。`],
'theme.dark':[`Dark theme`,`Tema scuro`,`Tema oscuro`,`Tema escuro`,`ダークテーマ`],
'theme.dark.h':[`Turn off for the light theme.`,`Disattiva per il tema chiaro.`,`Desactívalo para el tema claro.`,`Desativa para o tema claro.`,`オフにするとライトテーマになります。`],
'colors.title':[`Tier colors`,`Colori delle fasce`,`Colores de los niveles`,`Cores dos níveis`,`ティアの色`],
'colors.desc':[`Choose the color of each tier. The palette button in the toolbar turns color mode on/off.`,`Scegli il colore di ogni fascia. Il pulsante tavolozza nella barra degli strumenti attiva/disattiva la modalità colore.`,`Elige el color de cada nivel. El botón de paleta de la barra activa o desactiva el modo color.`,`Escolhe a cor de cada nível. O botão da paleta na barra ativa ou desativa o modo de cor.`,`各ティアの色を選びます。ツールバーのパレットボタンでカラーモードのオン/オフを切り替えます。`],
'prompt.title':[`Prompt`,`Prompt`,`Prompt`,`Prompt`,`プロンプト`],
'prompt.desc':[`The final part of the copied text. Fixed sections update automatically.`,`La parte finale del testo copiato. Le sezioni fisse si aggiornano da sole.`,`La parte final del texto copiado. Las secciones fijas se actualizan solas.`,`A parte final do texto copiado. As secções fixas atualizam-se sozinhas.`,`コピーされるテキストの最後の部分です。固定部分は自動で更新されます。`],
'prompt.p1':[`1 · Introduction — fixed`,`1 · Introduzione — fissa`,`1 · Introducción — fija`,`1 · Introdução — fixa`,`1 · 導入 — 固定`],
'prompt.p2':[`2 · Tier list — fixed`,`2 · Elenco delle fasce — fisso`,`2 · Lista de niveles — fija`,`2 · Lista de níveis — fixa`,`2 · ティア一覧 — 固定`],
'prompt.p3':[`3 · Personal notes`,`3 · Note personali`,`3 · Notas personales`,`3 · Notas pessoais`,`3 · 個人メモ`],
'prompt.p3.none':[`no active entries.`,`nessuna scheda attiva.`,`ninguna ficha activa.`,`nenhuma ficha ativa.`,`有効なエントリーはありません。`],
'prompt.p3.auto':[`automatic`,`automatica`,`automática`,`automática`,`自動`],
'show.preview':[`show preview`,`mostra anteprima`,`mostrar vista previa`,`mostrar pré-visualização`,`プレビューを表示`],
'prompt.p4':[`4 · Final part`,`4 · Parte finale`,`4 · Parte final`,`4 · Parte final`,`4 · 最後の部分`],
'prompt.default':[`Based on this ranking, which new anime might I like?`,`In base a questa classifica, quali nuovi anime potrebbero piacermi?`,`Según este ranking, ¿qué anime nuevos podrían gustarme?`,`Com base neste ranking, que novos anime poderão agradar-me?`,`このランキングをもとに、私が気に入りそうな新しいアニメを教えてください。`],
'prompt.copied':[`Prompt copied.`,`Prompt copiato.`,`Prompt copiado.`,`Prompt copiado.`,`プロンプトをコピーしました。`],
'prompt.saved':[`Prompt saved.`,`Prompt salvato.`,`Prompt guardado.`,`Prompt guardado.`,`プロンプトを保存しました。`],
'session.only':[`This session only.`,`Solo per questa sessione.`,`Solo en esta sesión.`,`Só nesta sessão.`,`このセッションのみ有効です。`],
'reset':[`Reset`,`Ripristina`,`Restablecer`,`Repor`,`リセット`],
'titles.title':[`Title list`,`Elenco titoli`,`Lista de títulos`,`Lista de títulos`,`タイトル一覧`],
'titles.desc':[`All titles, one per line, without tiers.`,`Tutti i titoli, uno per riga, senza fasce.`,`Todos los títulos, uno por línea, sin niveles.`,`Todos os títulos, um por linha, sem níveis.`,`すべてのタイトルを1行ずつ、ティアなしで表示します。`],
'titles.recent':[`Latest added`,`Ultimi aggiunti`,`Últimos añadidos`,`Últimos adicionados`,`追加順`],
'titles.bytier':[`By tier`,`Per fascia`,`Por nivel`,`Por nível`,`ティア別`],
'titles.latest':[`latest first`,`dal più recente`,`más recientes primero`,`mais recentes primeiro`,`新しい順`],
'titles.bytier.m':[`by tier`,`per fascia`,`por nivel`,`por nível`,`ティア別`],
'titles.meta':[`{n} titles · {mode}`,`{n} titoli · {mode}`,`{n} títulos · {mode}`,`{n} títulos · {mode}`,`{n}件 · {mode}`],
'copy.list':[`Copy list`,`Copia elenco`,`Copiar lista`,`Copiar lista`,`一覧をコピー`],
'copy.manual':[`Copy manually.`,`Copia a mano.`,`Copia manualmente.`,`Copia manualmente.`,`手動でコピーしてください。`],
'copied':[`Copied.`,`Copiato.`,`Copiado.`,`Copiado.`,`コピーしました。`],
'copy.fail':[`Unable to copy.`,`Impossibile copiare.`,`No se pudo copiar.`,`Não foi possível copiar.`,`コピーできませんでした。`],
'hist.title':[`History`,`Cronologia`,`Historial`,`Histórico`,`履歴`],
'hist.desc':[`Restore a previous state (last 15 changes).`,`Ripristina uno stato precedente (ultime 15 modifiche).`,`Restaura un estado anterior (últimos 15 cambios).`,`Restaura um estado anterior (últimas 15 alterações).`,`以前の状態に戻します(直近15件の変更)。`],
'hist.none':[`No previous changes.`,`Nessuna modifica precedente.`,`Sin cambios anteriores.`,`Sem alterações anteriores.`,`以前の変更はありません。`],
'hist.change':[`Change`,`Modifica`,`Cambio`,`Alteração`,`変更`],
'hist.detail':[`{n} anime · {m} tiers`,`{n} anime · {m} fasce`,`{n} anime · {m} niveles`,`{n} anime · {m} níveis`,`{n}作品 · {m}ティア`],
'online.title':[`Online search`,`Ricerca online`,`Búsqueda en línea`,`Pesquisa online`,`オンライン検索`],
'online.desc':[`Free public catalog: AniList, with Tenrai as backup.`,`Catalogo pubblico gratuito: AniList, con Tenrai come riserva.`,`Catálogo público gratuito: AniList, con Tenrai como respaldo.`,`Catálogo público gratuito: AniList, com Tenrai como reserva.`,`無料の公開カタログ:AniList(予備としてTenrai)。`],
'online.enable':[`Enable online search`,`Attiva la ricerca online`,`Activar la búsqueda en línea`,`Ativar a pesquisa online`,`オンライン検索を有効にする`],
'online.on':[`Search enabled.`,`Ricerca attiva.`,`Búsqueda activada.`,`Pesquisa ativada.`,`検索は有効です。`],
'online.off':[`Search disabled.`,`Ricerca disattivata.`,`Búsqueda desactivada.`,`Pesquisa desativada.`,`検索は無効です。`],
'online.disabled':[`Online search is disabled.`,`La ricerca online è disattivata.`,`La búsqueda en línea está desactivada.`,`A pesquisa online está desativada.`,`オンライン検索は無効です。`],
'adult.title':[`Include adult content (18+)`,`Includi contenuti per adulti (18+)`,`Incluir contenido para adultos (18+)`,`Incluir conteúdo adulto (18+)`,`成人向けコンテンツを含める(18+)`],
'adult.desc':[`Off by default. When on, online results and the calendar can include adult titles and covers, marked 18+.`,`Disattivato di default. Se attivo, i risultati online e il calendario possono includere titoli e copertine per adulti, segnati 18+.`,`Desactivado por defecto. Si se activa, los resultados en línea y el calendario pueden incluir títulos y portadas para adultos, marcados 18+.`,`Desativado por defeito. Quando ativo, os resultados online e o calendário podem incluir títulos e capas para adultos, marcados 18+.`,`初期設定はオフです。オンにすると、オンライン検索結果とカレンダーに成人向け作品とカバーが含まれ、18+と表示されます。`],
'confirm.adult':[`Show adult (18+) titles and covers in online search results?`,`Mostrare titoli e copertine per adulti (18+) nei risultati di ricerca online?`,`¿Mostrar títulos y portadas para adultos (18+) en los resultados de búsqueda en línea?`,`Mostrar títulos e capas para adultos (18+) nos resultados da pesquisa online?`,`オンライン検索結果に成人向け(18+)の作品とカバーを表示しますか?`],
'toast.adulton':[`Adult content on.`,`Contenuti per adulti attivati.`,`Contenido para adultos activado.`,`Conteúdo adulto ativado.`,`成人向けコンテンツをオンにしました。`],
'toast.adultoff':[`Adult content off.`,`Contenuti per adulti disattivati.`,`Contenido para adultos desactivado.`,`Conteúdo adulto desativado.`,`成人向けコンテンツをオフにしました。`],
'toast.coloron':[`Colors on.`,`Colori attivati.`,`Colores activados.`,`Cores ativadas.`,`色をオンにしました。`],
'toast.coloroff':[`Colors off.`,`Colori disattivati.`,`Colores desactivados.`,`Cores desativadas.`,`色をオフにしました。`],
'backup.title':[`Backup`,`Backup`,`Copia de seguridad`,`Cópia de segurança`,`バックアップ`],
'backup.desc':[`Includes ranking, preferences and library. Private notes only if you select them.`,`Include classifica, preferenze e libreria. Le note private solo se le selezioni.`,`Incluye ranking, preferencias y biblioteca. Las notas privadas solo si las seleccionas.`,`Inclui ranking, preferências e biblioteca. As notas privadas só se as selecionares.`,`ランキング、設定、ライブラリを含みます。個人メモは選択した場合のみ含まれます。`],
'backup.notes':[`Include private notes`,`Includi le note private`,`Incluir notas privadas`,`Incluir notas privadas`,`個人メモを含める`],
'backup.download':[`Download backup`,`Scarica il backup`,`Descargar copia`,`Descarregar cópia`,`バックアップをダウンロード`],
'backup.load':[`Load backup`,`Carica backup`,`Cargar copia`,`Carregar cópia`,`バックアップを読み込む`],
'load.backup':[`↑ Load backup`,`↑ Carica backup`,`↑ Cargar copia`,`↑ Carregar cópia`,`↑ バックアップを読み込む`],
'maint.title':[`Maintenance`,`Manutenzione`,`Mantenimiento`,`Manutenção`,`メンテナンス`],
'maint.desc':[`Destructive actions. Clearing the ranking can be undone from the history, the library cannot: download a backup first.`,`Azioni distruttive. Svuotare la classifica si può annullare dalla cronologia, la libreria no: scarica prima un backup.`,`Acciones destructivas. Vaciar el ranking se puede deshacer desde el historial, la biblioteca no: descarga antes una copia.`,`Ações destrutivas. Limpar o ranking pode ser desfeito no histórico, a biblioteca não: descarrega primeiro uma cópia.`,`元に戻せない操作を含みます。ランキングのクリアは履歴から戻せますが、ライブラリは戻せません。先にバックアップをダウンロードしてください。`],
'maint.rank':[`Clear ranking`,`Svuota la classifica`,`Vaciar el ranking`,`Limpar o ranking`,`ランキングをクリア`],
'maint.lib':[`Clear library`,`Svuota la libreria`,`Vaciar la biblioteca`,`Limpar a biblioteca`,`ライブラリをクリア`],
'tut.title':[`Tutorial`,`Tutorial`,`Tutorial`,`Tutorial`,`チュートリアル`],
'tut.desc':[`A short tour of the ranking, library, calendar, profile and backup. It only starts when you ask.`,`Un breve giro tra classifica, libreria, calendario, profilo e backup. Parte solo quando lo chiedi.`,`Un breve recorrido por el ranking, la biblioteca, el calendario, el perfil y la copia. Solo empieza cuando lo pides.`,`Um breve percurso pelo ranking, biblioteca, calendário, perfil e cópia de segurança. Só começa quando pedires.`,`ランキング、ライブラリ、カレンダー、プロフィール、バックアップを巡る簡単なツアーです。ご希望のときだけ始まります。`],
'tut.start':[`Start tutorial`,`Avvia il tutorial`,`Iniciar tutorial`,`Iniciar tutorial`,`チュートリアルを開始`],
'how.title':[`How it works`,`Come funziona`,`Cómo funciona`,`Como funciona`,`しくみ`],
'how.p1':[`Each tier groups 5 titles on the same level. Within a tier there is no order: the titles are equivalent.`,`Ogni fascia raggruppa 5 titoli sullo stesso livello. Dentro una fascia non c’è ordine: i titoli sono equivalenti.`,`Cada nivel agrupa 5 títulos al mismo nivel. Dentro de un nivel no hay orden: los títulos son equivalentes.`,`Cada nível agrupa 5 títulos ao mesmo nível. Dentro de um nível não há ordem: os títulos são equivalentes.`,`各ティアは同じレベルの5作品をまとめます。ティア内に順位はなく、作品は同格です。`],
'how.p2':[`The cascade: when you add a title to a full tier, choose who gives up their spot or send the new title down to the next tier.`,`La cascata: quando aggiungi un titolo a una fascia piena, scegli chi cede il posto oppure manda il nuovo titolo alla fascia successiva.`,`La cascada: al añadir un título a un nivel lleno, elige quién cede su lugar o envía el título nuevo al nivel siguiente.`,`A cascata: ao adicionares um título a um nível cheio, escolhe quem cede o lugar ou envia o novo título para o nível seguinte.`,`カスケード:満員のティアに作品を追加するときは、枠を譲る作品を選ぶか、新しい作品を次のティアに送ります。`],
'sc.title':[`Shortcuts`,`Scorciatoie`,`Atajos`,`Atalhos`,`ショートカット`],
'sc.search':[`Search`,`Cerca`,`Buscar`,`Procurar`,`検索`],
'sc.search.d':[`only in Ranking`,`solo nella Classifica`,`solo en Ranking`,`só no Ranking`,`ランキングのみ`],
'sc.close':[`Close`,`Chiudi`,`Cerrar`,`Fechar`,`閉じる`],
'sc.close.d':[`cancels a drag or dialogs`,`annulla un trascinamento o le finestre`,`cancela un arrastre o los diálogos`,`cancela um arrastar ou as janelas`,`ドラッグやダイアログをキャンセル`],
'sc.confirm':[`Confirm`,`Conferma`,`Confirmar`,`Confirmar`,`確定`],
'sc.confirm.d':[`in the Add/Rename fields`,`nei campi Aggiungi/Rinomina`,`en los campos Añadir/Renombrar`,`nos campos Adicionar/Renomear`,`追加/名前変更の入力欄で`],
'sc.hold':[`Press and hold a title`,`Tieni premuto un titolo`,`Mantén pulsado un título`,`Mantém premido um título`,`タイトルを長押し`],
'sc.move':[`Move`,`Sposta`,`Mover`,`Mover`,`移動`],
'sc.move.d':[`then drag it onto a tier (with a mouse, just drag)`,`poi trascinalo su una fascia (con il mouse basta trascinare)`,`luego arrástralo a un nivel (con el ratón basta arrastrar)`,`depois arrasta-o para um nível (com o rato basta arrastar)`,`そのままティアへドラッグ(マウスならドラッグするだけ)`],
'sc.swipe':[`Swipe ↑ on a tier header`,`Scorri ↑ sull’intestazione di una fascia`,`Desliza ↑ en la cabecera de un nivel`,`Desliza ↑ no cabeçalho de um nível`,`ティアの見出しを ↑ にスワイプ`],
'sc.fold':[`Collapse/expand`,`Comprimi/espandi`,`Contraer/expandir`,`Recolher/expandir`,`閉じる/開く`],
'sc.fold.d':[`works with a mouse too`,`funziona anche con il mouse`,`funciona también con el ratón`,`funciona também com o rato`,`マウスでも使えます`],
'panel.empty':[`Select a title to see its details.`,`Seleziona un titolo per vederne i dettagli.`,`Selecciona un título para ver sus detalles.`,`Seleciona um título para ver os detalhes.`,`タイトルを選ぶと詳細が表示されます。`],
'panel.nolink':[`No library entry linked.`,`Nessuna scheda collegata.`,`Ninguna ficha vinculada.`,`Nenhuma ficha associada.`,`リンクされたエントリーはありません。`],
'close':[`Close`,`Chiudi`,`Cerrar`,`Fechar`,`閉じる`],
'dr.content':[`Content`,`Contenuto`,`Contenido`,`Conteúdo`,`コンテンツ`],
'dr.prompt':[`Customize prompt`,`Personalizza il prompt`,`Personalizar el prompt`,`Personalizar o prompt`,`プロンプトを編集`],
'dr.prompt.d':[`Edit the final part of the copied text.`,`Modifica la parte finale del testo copiato.`,`Edita la parte final del texto copiado.`,`Edita a parte final do texto copiado.`,`コピーされるテキストの最後の部分を編集します。`],
'dr.titles.d':[`Titles only, without tiers.`,`Solo i titoli, senza fasce.`,`Solo los títulos, sin niveles.`,`Só os títulos, sem níveis.`,`ティアなしでタイトルのみ。`],
'dr.hist.d':[`Restore a previous state.`,`Ripristina uno stato precedente.`,`Restaura un estado anterior.`,`Restaura um estado anterior.`,`以前の状態に戻します。`],
'dr.goto':[`Go to`,`Vai a`,`Ir a`,`Ir para`,`移動`],
'dr.jump.d':[`Jump straight to a TOP.`,`Salta direttamente a un TOP.`,`Salta directamente a un TOP.`,`Salta diretamente para um TOP.`,`TOPへ直接ジャンプします。`],
'jump.title':[`Go to a tier`,`Vai a una fascia`,`Ir a un nivel`,`Ir para um nível`,`ティアへ移動`],
'jump.desc':[`Tap a tier to jump straight to it.`,`Tocca una fascia per andarci subito.`,`Toca un nivel para ir directamente.`,`Toca num nível para ir diretamente.`,`ティアをタップするとすぐに移動します。`],
'jump.top':[`↑ Top`,`↑ In alto`,`↑ Arriba`,`↑ Topo`,`↑ 先頭`],
'jump.bottom':[`↓ Bottom`,`↓ In basso`,`↓ Abajo`,`↓ Fundo`,`↓ 末尾`],
'bulk.title':[`Bulk add`,`Aggiunta multipla`,`Añadir varios`,`Adicionar vários`,`まとめて追加`],
'bulk.help':[`One title per line.`,`Un titolo per riga.`,`Un título por línea.`,`Um título por linha.`,`1行に1タイトル。`],
'sum.title':[`Cascade summary`,`Riepilogo della cascata`,`Resumen de la cascada`,`Resumo da cascata`,`カスケードの概要`],
'sum.undo':[`Undo all`,`Annulla tutto`,`Deshacer todo`,`Desfazer tudo`,`すべて元に戻す`],
'ok':[`Ok`,`Ok`,`Ok`,`Ok`,`OK`],
'chip.rename':[`Rename`,`Rinomina`,`Renombrar`,`Renomear`,`名前を変更`],
'chip.open':[`Open entry`,`Apri scheda`,`Abrir ficha`,`Abrir ficha`,`エントリーを開く`],
'chip.create':[`Create entry`,`Crea scheda`,`Crear ficha`,`Criar ficha`,`エントリーを作成`],
'chip.remove':[`Remove`,`Rimuovi`,`Quitar`,`Remover`,`削除`],
'ren.new':[`New title`,`Nuovo titolo`,`Título nuevo`,`Novo título`,`新しいタイトル`],
'ren.search':[`Search online`,`Cerca online`,`Buscar en línea`,`Pesquisar online`,`オンラインで検索`],
'tour.skip':[`Skip`,`Salta`,`Omitir`,`Saltar`,`スキップ`],
'tour.next':[`Next`,`Avanti`,`Siguiente`,`Seguinte`,`次へ`],
'tour.done':[`Done`,`Fine`,`Listo`,`Concluir`,`完了`],
'page.home':[`Anime Ranking`,`Classifica Anime`,`Ranking de Anime`,`Ranking de Anime`,`アニメランキング`],
'page.library':[`Anime Library`,`Libreria Anime`,`Biblioteca de Anime`,`Biblioteca de Anime`,`アニメライブラリ`],
'page.calendar':[`Airing Calendar`,`Calendario delle uscite`,`Calendario de emisiones`,`Calendário de estreias`,`放送カレンダー`],
'page.profile':[`Profile`,`Profilo`,`Perfil`,`Perfil`,`プロフィール`],
'page.settings':[`Settings`,`Impostazioni`,`Ajustes`,`Definições`,`設定`],
'page.entry':[`Anime Entry`,`Scheda Anime`,`Ficha de Anime`,`Ficha de Anime`,`アニメのエントリー`],
'sub.home':[`Cascade system · Tiers of 5 titles. All anime in the same tier are on the same level: the order of names does not indicate a preference.`,`Sistema a cascata · Fasce da 5 titoli. Tutti gli anime nella stessa fascia sono sullo stesso livello: l’ordine dei nomi non indica una preferenza.`,`Sistema en cascada · Niveles de 5 títulos. Todos los anime de un mismo nivel están al mismo nivel: el orden de los nombres no indica preferencia.`,`Sistema em cascata · Níveis de 5 títulos. Todos os anime do mesmo nível estão ao mesmo nível: a ordem dos nomes não indica preferência.`,`カスケード方式 · 5作品ずつのティア。同じティアの作品は同格で、並び順は好みの順位を表しません。`],
'sub.library':[`Entries independent from the ranking, with reviews, private notes and covers.`,`Schede indipendenti dalla classifica, con recensioni, note private e copertine.`,`Fichas independientes del ranking, con reseñas, notas privadas y portadas.`,`Fichas independentes do ranking, com críticas, notas privadas e capas.`,`ランキングとは別に管理するエントリー。レビュー、個人メモ、カバー付き。`],
'sub.calendar':[`Anime airing this week, in your local time. Data from AniList.`,`Gli anime in uscita questa settimana, nel tuo orario locale. Dati da AniList.`,`Anime que se emiten esta semana, en tu hora local. Datos de AniList.`,`Anime a estrear esta semana, na tua hora local. Dados do AniList.`,`今週放送されるアニメ(現地時間)。データはAniListより。`],
'sub.profile':[`Anime distribution, ratings and links between ranking and library.`,`Distribuzione degli anime, voti e collegamenti tra classifica e libreria.`,`Distribución de anime, notas y vínculos entre ranking y biblioteca.`,`Distribuição de anime, notas e ligações entre ranking e biblioteca.`,`アニメの分布、評価、ランキングとライブラリのつながり。`],
'sub.settings':[`Language, theme, tier colors, prompt, backup. Preferences are included in the JSON backup.`,`Lingua, tema, colori delle fasce, prompt, backup. Le preferenze sono incluse nel backup JSON.`,`Idioma, tema, colores de los niveles, prompt, copia. Las preferencias se incluyen en la copia JSON.`,`Idioma, tema, cores dos níveis, prompt, cópia. As preferências são incluídas na cópia JSON.`,`言語、テーマ、ティアの色、プロンプト、バックアップ。設定はJSONバックアップに含まれます。`],
'sub.entry':[`Cover, review, notes, seasons and episode progress.`,`Copertina, recensione, note, stagioni e progresso degli episodi.`,`Portada, reseña, notas, temporadas y progreso de episodios.`,`Capa, crítica, notas, temporadas e progresso dos episódios.`,`カバー、レビュー、メモ、シーズン、視聴済みエピソード。`],
'stat.anime':[`anime`,`anime`,`anime`,`anime`,`作品`],
'stat.tiers':[`active tiers`,`fasce attive`,`niveles activos`,`níveis ativos`,`ティア数`],
'stat.entries':[`entries`,`schede`,`fichas`,`fichas`,`エントリー`],
'stat.active':[`active`,`attive`,`activas`,`ativas`,`進行中`],
'stat.avg':[`avg rating`,`voto medio`,`nota media`,`nota média`,`平均評価`],
'found.one':[`{n} title found in {tiers}`,`{n} titolo trovato in {tiers}`,`{n} título encontrado en {tiers}`,`{n} título encontrado em {tiers}`,`{tiers} に{n}件見つかりました`],
'found.other':[`{n} titles found in {tiers}`,`{n} titoli trovati in {tiers}`,`{n} títulos encontrados en {tiers}`,`{n} títulos encontrados em {tiers}`,`{tiers} に{n}件見つかりました`],
'found.none':[`No titles found.`,`Nessun titolo trovato.`,`No se encontraron títulos.`,`Nenhum título encontrado.`,`該当するタイトルはありません。`],
'free.slot':[`Free slot`,`Posto libero`,`Hueco libre`,`Vaga livre`,`空き枠`],
'tier.empty':[`The ranking is empty.`,`La classifica è vuota.`,`El ranking está vacío.`,`O ranking está vazio.`,`ランキングは空です。`],
'tier.new':[`new tier`,`nuova fascia`,`nuevo nivel`,`novo nível`,`新規ティア`],
'drag.new':[`＋ Drag here to create {tier}`,`＋ Trascina qui per creare {tier}`,`＋ Arrastra aquí para crear {tier}`,`＋ Arrasta para aqui para criar {tier}`,`＋ ここにドラッグして {tier} を作成`],
'dup.list':[`Already in the list: “{title}”.`,`Già presente nell’elenco: “{title}”.`,`Ya está en la lista: “{title}”.`,`Já está na lista: “{title}”.`,`すでにリストにあります:「{title}」`],
'dup.inlist':[`“{title}” is already in the list.`,`“{title}” è già nell’elenco.`,`“{title}” ya está en la lista.`,`“{title}” já está na lista.`,`「{title}」はすでにリストにあります。`],
'dup.exists':[`Already exists: “{title}”.`,`Esiste già: “{title}”.`,`Ya existe: “{title}”.`,`Já existe: “{title}”.`,`すでに存在します:「{title}」`],
'add.ph':[`E.g. Frieren`,`Es. Frieren`,`Ej. Frieren`,`Ex. Frieren`,`例:Frieren`],
'add.title':[`Add a new anime`,`Aggiungi un nuovo anime`,`Añadir un anime nuevo`,`Adicionar um novo anime`,`新しいアニメを追加`],
'add.title.bulk':[`Add multiple anime`,`Aggiungi più anime`,`Añadir varios anime`,`Adicionar vários anime`,`複数のアニメを追加`],
'add.desc':[`Choose the tier. If it is full, the cascade starts.`,`Scegli la fascia. Se è piena, parte la cascata.`,`Elige el nivel. Si está lleno, empieza la cascada.`,`Escolhe o nível. Se estiver cheio, começa a cascata.`,`ティアを選びます。満員ならカスケードが始まります。`],
'add.desc.bulk':[`One title per line. Duplicates are ignored.`,`Un titolo per riga. I duplicati vengono ignorati.`,`Un título por línea. Los duplicados se ignoran.`,`Um título por linha. Os duplicados são ignorados.`,`1行に1タイトル。重複は無視されます。`],
'add.help':[`Online search runs as you type.`,`La ricerca online parte mentre scrivi.`,`La búsqueda en línea se hace mientras escribes.`,`A pesquisa online corre enquanto escreves.`,`入力中にオンライン検索が行われます。`],
'continue':[`Continue`,`Continua`,`Continuar`,`Continuar`,`続ける`],
'bulk.ready':[`{n} ready.`,`{n} pronti.`,`{n} listos.`,`{n} prontos.`,`{n}件追加可能。`],
'bulk.readyd':[`{n} ready · {d} duplicates.`,`{n} pronti · {d} duplicati.`,`{n} listos · {d} duplicados.`,`{n} prontos · {d} duplicados.`,`{n}件追加可能 · 重複{d}件。`],
'bulk.added':[`Added {n}.`,`Aggiunti {n}.`,`Añadidos {n}.`,`Adicionados {n}.`,`{n}件を追加しました。`],
'bulk.addedd':[`Added {n} · {d} duplicates.`,`Aggiunti {n} · {d} duplicati.`,`Añadidos {n} · {d} duplicados.`,`Adicionados {n} · {d} duplicados.`,`{n}件を追加 · 重複{d}件。`],
'snap.add':[`Add`,`Aggiunta`,`Añadir`,`Adicionar`,`追加`],
'snap.bulk':[`Bulk add ({n})`,`Aggiunta multipla ({n})`,`Añadir varios ({n})`,`Adicionar vários ({n})`,`まとめて追加({n})`],
'snap.clear':[`Clear`,`Svuota`,`Vaciar`,`Limpar`,`クリア`],
'snap.import':[`Import`,`Importazione`,`Importar`,`Importar`,`インポート`],
'snap.removed':[`Removed {name}`,`Rimosso {name}`,`Quitado {name}`,`Removido {name}`,`{name} を削除`],
'snap.renamed':[`Renamed {title}`,`Rinominato {title}`,`Renombrado {title}`,`Renomeado {title}`,`{title} の名前を変更`],
'snap.moved':[`Moved {title}`,`Spostato {title}`,`Movido {title}`,`Movido {title}`,`{title} を移動`],
'undone':[`Undone.`,`Annullato.`,`Deshecho.`,`Desfeito.`,`元に戻しました。`],
'restored':[`Restored.`,`Ripristinato.`,`Restaurado.`,`Restaurado.`,`復元しました。`],
'warn.notsaved':[`WARNING: not saved.`,`ATTENZIONE: non salvato.`,`ATENCIÓN: no guardado.`,`ATENÇÃO: não guardado.`,`警告:保存されていません。`],
'warn.short':[`WARNING.`,`ATTENZIONE.`,`ATENCIÓN.`,`ATENÇÃO.`,`警告。`],
'save.failed':[`Save failed.`,`Salvataggio non riuscito.`,`No se pudo guardar.`,`Falha ao guardar.`,`保存に失敗しました。`],
'prefs.notsaved':[`Preferences not saved.`,`Preferenze non salvate.`,`Preferencias no guardadas.`,`Preferências não guardadas.`,`設定を保存できませんでした。`],
'lib.notsaved':[`Library not saved.`,`Libreria non salvata.`,`Biblioteca no guardada.`,`Biblioteca não guardada.`,`ライブラリを保存できませんでした。`],
'unable.save':[`Unable to save.`,`Impossibile salvare.`,`No se puede guardar.`,`Não foi possível guardar.`,`保存できません。`],
'data.invalid':[`Saved data is invalid.`,`I dati salvati non sono validi.`,`Los datos guardados no son válidos.`,`Os dados guardados são inválidos.`,`保存データが無効です。`],
'bk.last':[`Last backup: {date}.`,`Ultimo backup: {date}.`,`Última copia: {date}.`,`Última cópia: {date}.`,`最終バックアップ:{date}。`],
'bk.none':[`No backup.`,`Nessun backup.`,`Sin copia de seguridad.`,`Sem cópia de segurança.`,`バックアップなし。`],
'bk.storage':[`Storage: {used} MB of {quota} MB.`,`Spazio: {used} MB su {quota} MB.`,`Almacenamiento: {used} MB de {quota} MB.`,`Armazenamento: {used} MB de {quota} MB.`,`ストレージ:{used} MB / {quota} MB。`],
'bk.r.none':[`No backup downloaded yet.`,`Nessun backup scaricato finora.`,`Aún no has descargado ninguna copia.`,`Ainda não descarregaste nenhuma cópia.`,`まだバックアップをダウンロードしていません。`],
'bk.r.changes':[`{n} changes since the last backup.`,`{n} modifiche dall’ultimo backup.`,`{n} cambios desde la última copia.`,`{n} alterações desde a última cópia.`,`前回のバックアップから{n}件の変更があります。`],
'bk.r.days':[`Last backup {n} days ago.`,`Ultimo backup {n} giorni fa.`,`Última copia hace {n} días.`,`Última cópia há {n} dias.`,`最後のバックアップは{n}日前です。`],
'bk.dl':[`Download`,`Scarica`,`Descargar`,`Descarregar`,`ダウンロード`],
'bk.later':[`Later`,`Più tardi`,`Más tarde`,`Mais tarde`,`あとで`],
'bk.done':[`Backup downloaded: {n} entries, {m} seasons.`,`Backup scaricato: {n} schede, {m} stagioni.`,`Copia descargada: {n} fichas, {m} temporadas.`,`Cópia descarregada: {n} fichas, {m} temporadas.`,`バックアップをダウンロードしました:{n}件のエントリー、{m}シーズン。`],
'bk.done.notes':[`Backup with notes: {n} entries, {m} seasons.`,`Backup con note: {n} schede, {m} stagioni.`,`Copia con notas: {n} fichas, {m} temporadas.`,`Cópia com notas: {n} fichas, {m} temporadas.`,`メモ付きバックアップ:{n}件のエントリー、{m}シーズン。`],
'bk.loaded':[`Backup loaded.`,`Backup caricato.`,`Copia cargada.`,`Cópia carregada.`,`バックアップを読み込みました。`],
'imp.format':[`Invalid backup format`,`Formato di backup non valido`,`Formato de copia no válido`,`Formato de cópia inválido`,`バックアップの形式が正しくありません`],
'imp.tier5':[`A tier has more than 5 titles.`,`Una fascia ha più di 5 titoli.`,`Un nivel tiene más de 5 títulos.`,`Um nível tem mais de 5 títulos.`,`5作品を超えるティアがあります。`],
'imp.dups':[`Duplicate titles.`,`Titoli duplicati.`,`Títulos duplicados.`,`Títulos duplicados.`,`タイトルが重複しています。`],
'imp.confirm':[`Load the backup ({n} anime{extra})?`,`Caricare il backup ({n} anime{extra})?`,`¿Cargar la copia ({n} anime{extra})?`,`Carregar a cópia ({n} anime{extra})?`,`バックアップ({n}作品{extra})を読み込みますか?`],
'imp.extra':[`, {e} entries, {s} seasons`,`, {e} schede, {s} stagioni`,`, {e} fichas, {s} temporadas`,`, {e} fichas, {s} temporadas`,`、{e}件のエントリー、{s}シーズン`],
'imp.err':[`Error: {msg}`,`Errore: {msg}`,`Error: {msg}`,`Erro: {msg}`,`エラー:{msg}`],
'imp.invalid':[`invalid file.`,`file non valido.`,`archivo no válido.`,`ficheiro inválido.`,`無効なファイルです。`],
'confirm.remove':[`Remove “{name}”?`,`Rimuovere “{name}”?`,`¿Quitar “{name}”?`,`Remover “{name}”?`,`「{name}」を削除しますか?`],
'confirm.clear':[`Delete all anime from the ranking?`,`Eliminare tutti gli anime dalla classifica?`,`¿Eliminar todos los anime del ranking?`,`Eliminar todos os anime do ranking?`,`ランキングのアニメをすべて削除しますか?`],
'confirm.restore':[`Restore this state?`,`Ripristinare questo stato?`,`¿Restaurar este estado?`,`Restaurar este estado?`,`この状態に復元しますか?`],
'confirm.delentry':[`Delete the entry “{title}”? If it is in the ranking, it stays there.`,`Eliminare la scheda “{title}”? Se è in classifica, ci resta.`,`¿Eliminar la ficha “{title}”? Si está en el ranking, se queda allí.`,`Eliminar a ficha “{title}”? Se estiver no ranking, continua lá.`,`エントリー「{title}」を削除しますか?ランキングにある場合はそのまま残ります。`],
'confirm.clearlib':[`Delete all {n} entries? The ranking does not change. This cannot be undone.`,`Eliminare tutte le {n} schede? La classifica non cambia. Non si può annullare.`,`¿Eliminar las {n} fichas? El ranking no cambia. No se puede deshacer.`,`Eliminar as {n} fichas? O ranking não muda. Não pode ser desfeito.`,`{n}件のエントリーをすべて削除しますか?ランキングは変わりません。元に戻せません。`],
'removed':[`“{name}” removed.`,`“{name}” rimosso.`,`“{name}” quitado.`,`“{name}” removido.`,`「{name}」を削除しました。`],
'cleared':[`Ranking cleared.`,`Classifica svuotata.`,`Ranking vaciado.`,`Ranking limpo.`,`ランキングをクリアしました。`],
'empty.already':[`Already empty.`,`Già vuota.`,`Ya está vacío.`,`Já está vazio.`,`すでに空です。`],
'lib.cleared':[`Library cleared.`,`Libreria svuotata.`,`Biblioteca vaciada.`,`Biblioteca limpa.`,`ライブラリをクリアしました。`],
'casc.added':[`“{title}” added to {tier}`,`“{title}” aggiunto a {tier}`,`“{title}” añadido a {tier}`,`“{title}” adicionado a {tier}`,`「{title}」を {tier} に追加`],
'casc.moved':[`“{title}” moved to {tier}`,`“{title}” spostato in {tier}`,`“{title}” movido a {tier}`,`“{title}” movido para {tier}`,`「{title}」を {tier} に移動`],
'casc.added.m':[`“{title}” added to {tier}.`,`“{title}” aggiunto a {tier}.`,`“{title}” añadido a {tier}.`,`“{title}” adicionado a {tier}.`,`「{title}」を {tier} に追加しました。`],
'casc.moved.m':[`“{title}” moved to {tier}.`,`“{title}” spostato in {tier}.`,`“{title}” movido a {tier}.`,`“{title}” movido para {tier}.`,`「{title}」を {tier} に移動しました。`],
'casc.down':[`“{title}” moves down from {from} to {tier}`,`“{title}” scende da {from} a {tier}`,`“{title}” baja de {from} a {tier}`,`“{title}” desce de {from} para {tier}`,`「{title}」が {from} から {tier} に下がります`],
'casc.done':[`Cascade complete.`,`Cascata completata.`,`Cascada completada.`,`Cascata concluída.`,`カスケードが完了しました。`],
'casc.full':[`{tier} is full`,`{tier} è piena`,`{tier} está lleno`,`{tier} está cheio`,`{tier} は満員です`],
'casc.desc':[`Adding “{title}”. Pick the title that moves down to {next}, or send “{title}” down instead.`,`Aggiungi “{title}”. Scegli il titolo che scende a {next}, oppure manda giù “{title}”.`,`Añadiendo “{title}”. Elige el título que baja a {next}, o envía “{title}” hacia abajo.`,`A adicionar “{title}”. Escolhe o título que desce para {next}, ou envia “{title}” para baixo.`,`「{title}」を追加します。{next} に下げる作品を選ぶか、「{title}」自体を下げてください。`],
'casc.moves':[`“{title}” moves down to {next}`,`“{title}” scende a {next}`,`“{title}” baja a {next}`,`“{title}” desce para {next}`,`「{title}」を {next} に下げる`],
'casc.send':[`Send “{title}” down`,`Manda giù “{title}”`,`Enviar “{title}” hacia abajo`,`Enviar “{title}” para baixo`,`「{title}」を下げる`],
'in.tier':[`In {tier}`,`In {tier}`,`En {tier}`,`Em {tier}`,`{tier} に所属`],
'has.entry':[`has entry`,`ha una scheda`,`tiene ficha`,`tem ficha`,`エントリーあり`],
'has.notes':[`Has private notes`,`Ha note private`,`Tiene notas privadas`,`Tem notas privadas`,`個人メモあり`],
'seasons.one':[`{n} season`,`{n} stagione`,`{n} temporada`,`{n} temporada`,`{n}シーズン`],
'seasons.other':[`{n} seasons`,`{n} stagioni`,`{n} temporadas`,`{n} temporadas`,`{n}シーズン`],
'seasons.none':[`none yet`,`ancora nessuna`,`ninguna aún`,`ainda nenhuma`,`まだありません`],
'ep':[`ep`,`ep`,`ep`,`ep`,`話`],
'ep.watched':[`{w}{tot} ep watched`,`{w}{tot} ep visti`,`{w}{tot} ep vistos`,`{w}{tot} ep vistos`,`{w}{tot} 話視聴済み`],
'ep.less':[`One episode less`,`Un episodio in meno`,`Un episodio menos`,`Menos um episódio`,`1話減らす`],
'ep.more':[`One episode more`,`Un episodio in più`,`Un episodio más`,`Mais um episódio`,`1話増やす`],
'ep.watchedlbl':[`Episodes watched`,`Episodi visti`,`Episodios vistos`,`Episódios vistos`,`視聴済みエピソード`],
'ep.totallbl':[`Total episodes`,`Episodi totali`,`Episodios totales`,`Episódios totais`,`全エピソード`],
'entry.title':[`Anime entry`,`Scheda anime`,`Ficha de anime`,`Ficha de anime`,`アニメのエントリー`],
'entry.edit':[`Edit entry`,`Modifica scheda`,`Editar ficha`,`Editar ficha`,`エントリーを編集`],
'entry.new':[`New entry`,`Nuova scheda`,`Nueva ficha`,`Nova ficha`,`新規エントリー`],
'entry.noyet':[`No entry yet`,`Ancora nessuna scheda`,`Aún no hay ficha`,`Ainda sem ficha`,`エントリーはまだありません`],
'entry.noentry':[`This anime has no entry in your library.`,`Questo anime non ha una scheda nella tua libreria.`,`Este anime no tiene ficha en tu biblioteca.`,`Este anime não tem ficha na tua biblioteca.`,`このアニメはライブラリにエントリーがありません。`],
'entry.dup':[`An entry for “{title}” already exists.`,`Esiste già una scheda per “{title}”.`,`Ya existe una ficha para “{title}”.`,`Já existe uma ficha para “{title}”.`,`「{title}」のエントリーはすでにあります。`],
'entry.updated':[`Entry updated.`,`Scheda aggiornata.`,`Ficha actualizada.`,`Ficha atualizada.`,`エントリーを更新しました。`],
'entry.created':[`Entry created.`,`Scheda creata.`,`Ficha creada.`,`Ficha criada.`,`エントリーを作成しました。`],
'entry.deleted':[`Entry deleted.`,`Scheda eliminata.`,`Ficha eliminada.`,`Ficha eliminada.`,`エントリーを削除しました。`],
'go.rank':[`Go to ranking`,`Vai alla classifica`,`Ir al ranking`,`Ir para o ranking`,`ランキングへ`],
'add.rank':[`Add to ranking`,`Aggiungi alla classifica`,`Añadir al ranking`,`Adicionar ao ranking`,`ランキングに追加`],
'edit':[`Edit`,`Modifica`,`Editar`,`Editar`,`編集`],
'enter.title':[`Enter a title.`,`Inserisci un titolo.`,`Introduce un título.`,`Introduz um título.`,`タイトルを入力してください。`],
'enter.title.first':[`Enter a title first.`,`Prima inserisci un titolo.`,`Primero introduce un título.`,`Primeiro introduz um título.`,`先にタイトルを入力してください。`],
'entries.one':[`{n} entry`,`{n} scheda`,`{n} ficha`,`{n} ficha`,`{n}件のエントリー`],
'entries.other':[`{n} entries`,`{n} schede`,`{n} fichas`,`{n} fichas`,`{n}件のエントリー`],
'lib.s.done':[`{n} completed`,`{n} completati`,`{n} completados`,`{n} concluídos`,`視聴済み{n}件`],
'lib.s.watching':[`{n} watching`,`{n} in corso`,`{n} viendo`,`{n} a ver`,`視聴中{n}件`],
'lib.s.todo':[`{n} to watch`,`{n} da guardare`,`{n} por ver`,`{n} para ver`,`視聴予定{n}件`],
'lib.s.avg':[`average rating {v}`,`voto medio {v}`,`nota media {v}`,`nota média {v}`,`平均評価 {v}`],
'lib.nofound':[`No entry found for “{q}”.`,`Nessuna scheda trovata per “{q}”.`,`No se encontró ninguna ficha para “{q}”.`,`Nenhuma ficha encontrada para “{q}”.`,`「{q}」のエントリーは見つかりません。`],
'lib.nomatch':[`No entries match the filters.`,`Nessuna scheda corrisponde ai filtri.`,`Ninguna ficha coincide con los filtros.`,`Nenhuma ficha corresponde aos filtros.`,`条件に合うエントリーはありません。`],
'lib.empty':[`The library is empty.`,`La libreria è vuota.`,`La biblioteca está vacía.`,`A biblioteca está vazia.`,`ライブラリは空です。`],
'remove.x':[`Remove {x}`,`Rimuovi {x}`,`Quitar {x}`,`Remover {x}`,`{x} を削除`],
'genres.none':[`No genres yet.`,`Ancora nessun genere.`,`Aún no hay géneros.`,`Ainda sem géneros.`,`ジャンルはまだありません。`],
'genres.limit':[`Genre limit reached (12).`,`Limite di generi raggiunto (12).`,`Límite de géneros alcanzado (12).`,`Limite de géneros atingido (12).`,`ジャンルの上限(12)に達しました。`],
'season.n':[`Season {n}`,`Stagione {n}`,`Temporada {n}`,`Temporada {n}`,`シーズン{n}`],
'season.upcover':[`Upload season cover`,`Carica la copertina della stagione`,`Subir portada de la temporada`,`Carregar capa da temporada`,`シーズンのカバーをアップロード`],
'season.title':[`Season title`,`Titolo della stagione`,`Título de la temporada`,`Título da temporada`,`シーズンのタイトル`],
'season.remove':[`Remove season`,`Rimuovi stagione`,`Quitar temporada`,`Remover temporada`,`シーズンを削除`],
'season.limit':[`Season limit reached.`,`Limite di stagioni raggiunto.`,`Límite de temporadas alcanzado.`,`Limite de temporadas atingido.`,`シーズンの上限に達しました。`],
'season.nf':[`Season not found.`,`Stagione non trovata.`,`Temporada no encontrada.`,`Temporada não encontrada.`,`シーズンが見つかりません。`],
'season.linked':[`Added: the cover is kept as a link (it could not be copied).`,`Aggiunta: la copertina resta come link (non è stato possibile copiarla).`,`Añadida: la portada se mantiene como enlace (no se pudo copiar).`,`Adicionada: a capa fica como ligação (não foi possível copiá-la).`,`追加しました:カバーはリンクのままです(コピーできませんでした)。`],
'already.added':[`Already added.`,`Già aggiunta.`,`Ya añadida.`,`Já adicionada.`,`すでに追加済みです。`],
'adding':[`Adding…`,`Aggiungo…`,`Añadiendo…`,`A adicionar…`,`追加中…`],
'added':[`Added`,`Aggiunta`,`Añadida`,`Adicionada`,`追加済み`],
'saving':[`Saving…`,`Salvo…`,`Guardando…`,`A guardar…`,`保存中…`],
'cover.set':[`Cover set.`,`Copertina impostata.`,`Portada establecida.`,`Capa definida.`,`カバーを設定しました。`],
'cover.link':[`Cover set as a link (it could not be copied).`,`Copertina impostata come link (non è stato possibile copiarla).`,`Portada establecida como enlace (no se pudo copiar).`,`Capa definida como ligação (não foi possível copiá-la).`,`カバーをリンクとして設定しました(コピーできませんでした)。`],
'cover.up':[`Cover uploaded.`,`Copertina caricata.`,`Portada subida.`,`Capa carregada.`,`カバーをアップロードしました。`],
'nocover':[`This result has no cover.`,`Questo risultato non ha copertina.`,`Este resultado no tiene portada.`,`Este resultado não tem capa.`,`この結果にはカバーがありません。`],
'use.cover':[`Use cover`,`Usa copertina`,`Usar portada`,`Usar capa`,`カバーを使う`],
'use':[`Use`,`Usa`,`Usar`,`Usar`,`使う`],
'catalog':[`Catalog`,`Catalogo`,`Catálogo`,`Catálogo`,`カタログ`],
'cache':[`Cache`,`Cache`,`Caché`,`Cache`,`キャッシュ`],
'selected':[`Selected: {title}.`,`Selezionato: {title}.`,`Seleccionado: {title}.`,`Selecionado: {title}.`,`選択:{title}`],
'create':[`Create`,`Crea`,`Crear`,`Criar`,`作成`],
'err.img':[`Select an image.`,`Seleziona un’immagine.`,`Selecciona una imagen.`,`Seleciona uma imagem.`,`画像を選択してください。`],
'err.read':[`Read error.`,`Errore di lettura.`,`Error de lectura.`,`Erro de leitura.`,`読み込みエラー。`],
'err.unread':[`Unreadable image.`,`Immagine illeggibile.`,`Imagen ilegible.`,`Imagem ilegível.`,`画像を読み取れません。`],
'searching':[`Searching…`,`Ricerca in corso…`,`Buscando…`,`A pesquisar…`,`検索中…`],
'net.busy':[`Search in progress.`,`Ricerca in corso.`,`Búsqueda en curso.`,`Pesquisa em curso.`,`検索中です。`],
'net.wait':[`Wait {n}s.`,`Attendi {n}s.`,`Espera {n}s.`,`Aguarda {n}s.`,`{n}秒お待ちください。`],
'net.limit':[`Local limit.`,`Limite locale.`,`Límite local.`,`Limite local.`,`ローカルの上限に達しました。`],
'net.cache':[`Local cache.`,`Cache locale.`,`Caché local.`,`Cache local.`,`ローカルキャッシュ。`],
'net.results':[`{n} results · {src}.`,`{n} risultati · {src}.`,`{n} resultados · {src}.`,`{n} resultados · {src}.`,`{n}件の結果 · {src}。`],
'net.none':[`No results.`,`Nessun risultato.`,`Sin resultados.`,`Sem resultados.`,`結果がありません。`],
'net.limitwait':[`Limit reached. Wait {n}s.`,`Limite raggiunto. Attendi {n}s.`,`Límite alcanzado. Espera {n}s.`,`Limite atingido. Aguarda {n}s.`,`上限に達しました。{n}秒お待ちください。`],
'net.unavail':[`Unavailable: {msg}.`,`Non disponibile: {msg}.`,`No disponible: {msg}.`,`Indisponível: {msg}.`,`利用できません:{msg}。`],
'net.network':[`network`,`rete`,`red`,`rede`,`ネットワーク`],
'exp.intro1':[`My personal anime ranking, organized in tiers of 5.`,`La mia classifica personale di anime, organizzata in fasce da 5.`,`Mi ranking personal de anime, organizado en niveles de 5.`,`O meu ranking pessoal de anime, organizado em níveis de 5.`,`5作品ずつのティアに分けた、私のアニメランキングです。`],
'exp.intro2':[`Titles in the same tier are equivalent.`,`I titoli nella stessa fascia sono equivalenti.`,`Los títulos de un mismo nivel son equivalentes.`,`Os títulos do mesmo nível são equivalentes.`,`同じティアの作品は同格です。`],
'exp.notes':[`Personal notes:`,`Note personali:`,`Notas personales:`,`Notas pessoais:`,`個人メモ:`],
'exp.status':[`Status`,`Stato`,`Estado`,`Estado`,`ステータス`],
'exp.rating':[`Rating`,`Voto`,`Nota`,`Nota`,`評価`],
'exp.pnotes':[`Private notes`,`Note private`,`Notas privadas`,`Notas privadas`,`個人メモ`],
'prof.bystatus':[`Library by status`,`Libreria per stato`,`Biblioteca por estado`,`Biblioteca por estado`,`ステータス別ライブラリ`],
'prof.noentries':[`No entries.`,`Nessuna scheda.`,`Sin fichas.`,`Sem fichas.`,`エントリーはありません。`],
'prof.genres.d':[`Titles per genre. A title with several genres counts once for each.`,`Titoli per genere. Un titolo con più generi conta una volta per ciascuno.`,`Títulos por género. Un título con varios géneros cuenta una vez por cada uno.`,`Títulos por género. Um título com vários géneros conta uma vez por cada um.`,`ジャンルごとの作品数。複数ジャンルの作品はそれぞれ1件として数えます。`],
'prof.scope.rank':[`Showing: ranking only`,`Mostra: solo classifica`,`Mostrando: solo ranking`,`A mostrar: só ranking`,`表示:ランキングのみ`],
'prof.scope.lib':[`Showing: whole library`,`Mostra: tutta la libreria`,`Mostrando: toda la biblioteca`,`A mostrar: toda a biblioteca`,`表示:ライブラリ全体`],
'prof.nogenres':[`No genres yet. Add genres to your entries.`,`Ancora nessun genere. Aggiungi generi alle tue schede.`,`Aún no hay géneros. Añade géneros a tus fichas.`,`Ainda sem géneros. Adiciona géneros às tuas fichas.`,`ジャンルはまだありません。エントリーにジャンルを追加してください。`],
'prof.ratings':[`Ratings`,`Voti`,`Notas`,`Notas`,`評価`],
'prof.noratings':[`No ratings.`,`Nessun voto.`,`Sin notas.`,`Sem notas.`,`評価はありません。`],
'prof.links':[`Links`,`Collegamenti`,`Vínculos`,`Ligações`,`リンク`],
'prof.linked':[`Everything is linked.`,`Tutto è collegato.`,`Todo está vinculado.`,`Tudo está ligado.`,`すべてリンク済みです。`],
'prof.noentry':[`{title}: no entry`,`{title}: nessuna scheda`,`{title}: sin ficha`,`{title}: sem ficha`,`{title}:エントリーなし`],
'prof.notranked':[`{title}: not in the ranking`,`{title}: non in classifica`,`{title}: no está en el ranking`,`{title}: não está no ranking`,`{title}:ランキングにありません`],
'cal.loading':[`Loading the schedule…`,`Carico il calendario…`,`Cargando el calendario…`,`A carregar o calendário…`,`スケジュールを読み込み中…`],
'cal.error':[`Could not load the schedule. Press “Today” to retry.`,`Impossibile caricare il calendario. Premi “Oggi” per riprovare.`,`No se pudo cargar el calendario. Pulsa “Hoy” para reintentar.`,`Não foi possível carregar o calendário. Prime “Hoje” para tentar de novo.`,`スケジュールを読み込めませんでした。「今日」を押して再試行してください。`],
'cal.offline':[`Offline: showing saved data.`,`Offline: mostro i dati salvati.`,`Sin conexión: se muestran los datos guardados.`,`Offline: a mostrar os dados guardados.`,`オフライン:保存済みのデータを表示しています。`],
'cal.empty':[`No episodes.`,`Nessun episodio.`,`Sin episodios.`,`Sem episódios.`,`放送なし。`],
'cal.nomine':[`None of your anime air this week.`,`Nessuno dei tuoi anime esce questa settimana.`,`Ninguno de tus anime se emite esta semana.`,`Nenhum dos teus anime estreia esta semana.`,`今週放送される自分のアニメはありません。`],
'cal.ep.one':[`{n} episode`,`{n} episodio`,`{n} episodio`,`{n} episódio`,`{n}話`],
'cal.ep.other':[`{n} episodes`,`{n} episodi`,`{n} episodios`,`{n} episódios`,`{n}話`],
'cal.ep':[`Ep {n}`,`Ep {n}`,`Ep {n}`,`Ep {n}`,`第{n}話`],
'cal.source':[`Source: AniList`,`Fonte: AniList`,`Fuente: AniList`,`Fonte: AniList`,`出典:AniList`],
'cal.unverified':[`Times are the original broadcast schedule, shown in the selected time zone. Availability on streaming platforms is not verified.`,`Gli orari sono quelli della messa in onda originale, mostrati nel fuso selezionato. La disponibilità sulle piattaforme non è verificata.`,`Las horas son las de la emisión original, mostradas en la zona horaria elegida. La disponibilidad en las plataformas no está verificada.`,`As horas são as da emissão original, mostradas no fuso horário escolhido. A disponibilidade nas plataformas não está verificada.`,`時刻は元の放送スケジュールを選択したタイムゾーンで表示したものです。配信プラットフォームでの公開時刻は確認されていません。`],
'cal.mineb':[`Yours`,`Tuo`,`Tuyo`,`Teu`,`登録済み`],
'cal.info':[`Source and notes`,`Fonte e note`,`Fuente y notas`,`Fonte e notas`,`出典と注意`],
'cal.live':[`On air now`,`In onda ora`,`En emisión ahora`,`Em exibição agora`,`放送中`],
'cal.aired':[`Aired`,`Già uscito`,`Ya emitido`,`Já exibido`,`放送済み`],
'cal.inm':[`in {n} min`,`tra {n} min`,`en {n} min`,`em {n} min`,`{n}分後`],
'cal.inh':[`in {n} h`,`tra {n} h`,`en {n} h`,`em {n} h`,`{n}時間後`],
'ent.details':[`Details`,`Dettagli`,`Detalles`,`Detalhes`,`詳細`],
'prof.g.overview':[`Overview`,`Panoramica`,`Resumen`,`Resumo`,`概要`],
'prof.g.library':[`Library`,`Libreria`,`Biblioteca`,`Biblioteca`,`ライブラリ`],
'prof.g.links':[`Ranking and library links`,`Collegamenti classifica e libreria`,`Vínculos entre clasificación y biblioteca`,`Ligações entre ranking e biblioteca`,`ランキングとライブラリの連携`],
'disc.origin.all':[`All`,`Tutti`,`Todos`,`Todos`,`すべて`],
'disc.origin.JP':[`Anime`,`Anime`,`Anime`,`Anime`,`Anime`],
'disc.origin.CN':[`Donghua`,`Donghua`,`Donghua`,`Donghua`,`Donghua`],
'disc.origin.KR':[`Aeni`,`Aeni`,`Aeni`,`Aeni`,`Aeni`],
'disc.origin.TW':[`Donghua TW`,`Donghua TW`,`Donghua TW`,`Donghua TW`,`Donghua TW`],
'disc.seeall':[`See all`,`Vedi tutti`,`Ver todos`,`Ver todos`,`すべて見る`],
'disc.less':[`Show less`,`Mostra meno`,`Ver menos`,`Ver menos`,`閉じる`],
'disc.clear':[`Clear search`,`Cancella ricerca`,`Borrar búsqueda`,`Limpar pesquisa`,`検索をクリア`],
'disc.have.lib':[`In your library`,`È nella tua libreria`,`Está en tu biblioteca`,`Está na tua biblioteca`,`ライブラリにあります`],
'disc.have.season':[`Season inside “{title}”`,`Stagione dentro “{title}”`,`Temporada dentro de «{title}»`,`Temporada dentro de «{title}»`,`「{title}」のシーズンです`],
'disc.have.rank':[`In your ranking`,`È nella tua classifica`,`Está en tu clasificación`,`Está no teu ranking`,`ランキングにあります`],
'nav.discover':[`Discover`,`Scopri`,`Descubrir`,`Descobrir`,`発見`],
'page.discover':[`Discover`,`Scopri`,`Descubrir`,`Descobrir`,`発見`],
'sub.discover':[`Most popular and trending anime, top 20 for every genre.`,`Gli anime più popolari e in tendenza, top 20 per ogni genere.`,`Los anime más populares y en tendencia, top 20 por género.`,`Os animes mais populares e em tendência, top 20 por género.`,`人気・トレンドのアニメと、ジャンル別トップ20。`],
'disc.search.ph':[`Search any anime…`,`Cerca un anime…`,`Busca un anime…`,`Pesquisa um anime…`,`アニメを検索…`],
'disc.popular':[`Most popular`,`Più popolari`,`Más populares`,`Mais populares`,`人気順`],
'disc.trending':[`Trending now`,`In tendenza ora`,`En tendencia ahora`,`Em tendência agora`,`今のトレンド`],
'disc.all.popular':[`Most popular overall`,`Più popolari in assoluto`,`Más populares en general`,`Mais populares de sempre`,`総合人気`],
'disc.all.trending':[`Trending now`,`In tendenza ora`,`En tendencia ahora`,`Em tendência agora`,`今のトレンド`],
'disc.loading':[`Loading…`,`Caricamento…`,`Cargando…`,`A carregar…`,`読み込み中…`],
'disc.error':[`Could not load data from AniList.`,`Impossibile caricare i dati da AniList.`,`No se pudieron cargar los datos de AniList.`,`Não foi possível carregar os dados do AniList.`,`AniListからデータを読み込めませんでした。`],
'disc.retry':[`Retry`,`Riprova`,`Reintentar`,`Tentar de novo`,`再試行`],
'disc.none':[`Nothing found.`,`Nessun risultato.`,`Sin resultados.`,`Sem resultados.`,`見つかりません。`],
'disc.plot.loading':[`Loading plot…`,`Caricamento trama…`,`Cargando sinopsis…`,`A carregar sinopse…`,`あらすじを読み込み中…`],
'disc.plot.none':[`Plot not available.`,`Trama non disponibile.`,`Sinopsis no disponible.`,`Sinopse indisponível.`,`あらすじはありません。`],
'plot.title':[`Plot`,`Trama`,`Sinopsis`,`Sinopse`,`あらすじ`],
'plot.load':[`Load plot`,`Carica la trama`,`Cargar sinopsis`,`Carregar sinopse`,`あらすじを読み込む`],
'plot.nf':[`No matching anime found on AniList.`,`Nessun anime corrispondente trovato su AniList.`,`No se encontró ningún anime coincidente en AniList.`,`Nenhum anime correspondente encontrado no AniList.`,`AniListに一致するアニメが見つかりません。`],
'rev.show':[`Show reviews`,`Mostra recensioni`,`Mostrar reseñas`,`Mostrar críticas`,`レビューを表示`],
'rev.loading':[`Loading reviews…`,`Caricamento recensioni…`,`Cargando reseñas…`,`A carregar críticas…`,`レビューを読み込み中…`],
'rev.warn':[`Warning: reviews from AniList users may contain spoilers. They are not saved in your backup.`,`Attenzione: le recensioni degli utenti di AniList possono contenere spoiler. Non vengono salvate nel backup.`,`Atención: las reseñas de usuarios de AniList pueden contener spoilers. No se guardan en la copia de seguridad.`,`Atenção: as críticas de utilizadores do AniList podem conter spoilers. Não são guardadas na cópia de segurança.`,`注意:AniListユーザーのレビューにはネタバレが含まれる場合があります。バックアップには保存されません。`],
'rev.none':[`No reviews yet.`,`Ancora nessuna recensione.`,`Aún no hay reseñas.`,`Ainda sem críticas.`,`レビューはまだありません。`],
'rev.untitled':[`Review`,`Recensione`,`Reseña`,`Crítica`,`レビュー`],
'rev.by':[`by {user}`,`di {user}`,`de {user}`,`de {user}`,`{user}さん`],
'tour.d.t':[`Discover`,`Scopri`,`Descubrir`,`Descobrir`,`発見`],
'tour.d.x':[`Browse the most popular and trending anime, scroll each genre row sideways, search any title and open its plot. Tap Create entry to add it to your library with plot and genres already filled in.`,`Sfoglia gli anime più popolari e in tendenza, scorri di lato ogni riga di genere, cerca un titolo e leggi la trama. Con Crea scheda lo aggiungi alla libreria con trama e generi già compilati.`,`Explora los anime más populares y en tendencia, desliza cada fila de género, busca un título y lee su sinopsis. Con Crear ficha lo añades a tu biblioteca con sinopsis y géneros ya rellenados.`,`Explora os animes mais populares e em tendência, desliza cada linha de género, pesquisa um título e lê a sinopse. Com Criar ficha adicionas à biblioteca com sinopse e géneros já preenchidos.`,`人気・トレンドのアニメを見たり、ジャンルごとの行を横にスクロールしたり、作品を検索してあらすじを読めます。「エントリーを作成」であらすじとジャンル付きでライブラリに追加できます。`],
'tiers.none':[`No tiers.`,`Nessuna fascia.`,`Sin niveles.`,`Sem níveis.`,`ティアがありません。`],
'tour.0.t':[`Your ranking`,`La tua classifica`,`Tu ranking`,`O teu ranking`,`あなたのランキング`],
'tour.0.x':[`The ranking is made of tiers of 5 titles. Titles in the same tier are on the same level: the order inside a tier does not matter.`,`La classifica è fatta di fasce da 5 titoli. I titoli nella stessa fascia sono sullo stesso livello: l’ordine dentro la fascia non conta.`,`El ranking se compone de niveles de 5 títulos. Los títulos de un mismo nivel están al mismo nivel: el orden dentro del nivel no importa.`,`O ranking é feito de níveis de 5 títulos. Os títulos do mesmo nível estão ao mesmo nível: a ordem dentro do nível não conta.`,`ランキングは5作品ずつのティアでできています。同じティアの作品は同格で、ティア内の順番は関係ありません。`],
'tour.1.t':[`Add an anime`,`Aggiungi un anime`,`Añade un anime`,`Adiciona um anime`,`アニメを追加`],
'tour.1.x':[`Tap “＋ Add anime”. If the tier is full, the cascade asks who gives up their spot, or sends the new title down. Online search suggests names as you type, and Bulk add takes many titles at once.`,`Tocca “＋ Aggiungi anime”. Se la fascia è piena, la cascata chiede chi cede il posto oppure manda giù il nuovo titolo. La ricerca online suggerisce i nomi mentre scrivi e l’aggiunta multipla accetta molti titoli insieme.`,`Toca “＋ Añadir anime”. Si el nivel está lleno, la cascada pregunta quién cede su lugar o envía el título nuevo hacia abajo. La búsqueda en línea sugiere nombres mientras escribes y añadir varios acepta muchos títulos a la vez.`,`Toca em “＋ Adicionar anime”. Se o nível estiver cheio, a cascata pergunta quem cede o lugar ou envia o novo título para baixo. A pesquisa online sugere nomes enquanto escreves e adicionar vários aceita muitos títulos de uma vez.`,`「＋ アニメを追加」をタップします。ティアが満員の場合は、枠を譲る作品を選ぶか、新しい作品を下のティアに送ります。入力中にオンライン検索が候補を出し、「まとめて追加」で多数のタイトルを一度に追加できます。`],
'tour.2.t':[`Move and fold tiers`,`Sposta e comprimi le fasce`,`Mover y contraer niveles`,`Mover e recolher níveis`,`移動とたたみ方`],
'tour.2.x':[`Press and hold a title, then drag it onto another tier. Swipe up on a tier header to fold it. “Collapse all / Expand all” does it for every tier.`,`Tieni premuto un titolo e trascinalo su un’altra fascia. Scorri verso l’alto sull’intestazione di una fascia per comprimerla. “Comprimi tutte / Espandi tutte” lo fa per ogni fascia.`,`Mantén pulsado un título y arrástralo a otro nivel. Desliza hacia arriba en la cabecera de un nivel para contraerlo. “Contraer todos / Expandir todos” lo hace con todos los niveles.`,`Mantém premido um título e arrasta-o para outro nível. Desliza para cima no cabeçalho de um nível para o recolher. “Recolher todos / Expandir todos” faz isso a todos os níveis.`,`タイトルを長押しして、別のティアへドラッグします。ティアの見出しを上にスワイプすると閉じます。「すべて閉じる/すべて開く」で全ティアを一度に操作できます。`],
'tour.3.t':[`Search the ranking`,`Cerca nella classifica`,`Busca en el ranking`,`Procura no ranking`,`ランキングを検索`],
'tour.3.x':[`Type a title in the search bar: its tier opens by itself and the title is highlighted, even if the tier was folded.`,`Scrivi un titolo nella barra di ricerca: la sua fascia si apre da sola e il titolo viene evidenziato, anche se la fascia era compressa.`,`Escribe un título en la barra de búsqueda: su nivel se abre solo y el título se resalta, aunque el nivel estuviera contraído.`,`Escreve um título na barra de pesquisa: o nível abre-se sozinho e o título fica destacado, mesmo que o nível estivesse recolhido.`,`検索バーにタイトルを入力すると、そのティアが自動で開き、タイトルが強調表示されます。ティアが閉じていても同様です。`],
'tour.4.t':[`Settings`,`Impostazioni`,`Ajustes`,`Definições`,`設定`],
'tour.4.x':[`The Settings button opens a list with language, theme, tier colors, prompt text, title list, history, calendar time zone, backup and guide. You can search inside it.`,`Il pulsante Impostazioni apre un elenco con lingua, tema, colori delle fasce, testo del prompt, elenco dei titoli, cronologia, fuso orario del calendario, backup e guida. Puoi cercare al suo interno.`,`El botón Ajustes abre una lista con idioma, tema, colores de los niveles, texto del prompt, lista de títulos, historial, zona horaria del calendario, copia de seguridad y guía. Puedes buscar dentro.`,`O botão Definições abre uma lista com idioma, tema, cores das faixas, texto do prompt, lista de títulos, histórico, fuso horário do calendário, cópia de segurança e guia. Podes pesquisar lá dentro.`,`設定ボタンから、言語、テーマ、ティアの色、プロンプト、タイトル一覧、履歴、カレンダーのタイムゾーン、バックアップ、ガイドを開けます。検索もできます。`],
'tour.5.t':[`Library`,`Libreria`,`Biblioteca`,`Biblioteca`,`ライブラリ`],
'tour.5.x':[`Your entries live here, independent from the ranking. Search them, filter by status or genre, and tap “New entry” to add one.`,`Qui vivono le tue schede, indipendenti dalla classifica. Cercale, filtrale per stato o genere e tocca “Nuova scheda” per aggiungerne una.`,`Aquí viven tus fichas, independientes del ranking. Búscalas, fíltralas por estado o género y toca “Nueva ficha” para añadir una.`,`Aqui vivem as tuas fichas, independentes do ranking. Procura-as, filtra por estado ou género e toca em “Nova ficha” para adicionar uma.`,`ランキングとは別に、エントリーをここで管理します。検索、ステータスやジャンルでの絞り込み、「新規エントリー」で追加ができます。`],
'tour.6.t':[`Open an entry`,`Apri una scheda`,`Abre una ficha`,`Abre uma ficha`,`エントリーを開く`],
'tour.6.x':[`Tap an entry (or a title in the ranking) to open its page, then “Edit” to change it. Set the cover with “Find cover” or “Upload cover”, then status, rating (half points like 7.5 are fine), review and genres.`,`Tocca una scheda (o un titolo in classifica) per aprirla, poi “Modifica” per cambiarla. Imposta la copertina con “Trova copertina” o “Carica copertina”, poi stato, voto (vanno bene i mezzi punti come 7,5), recensione e generi.`,`Toca una ficha (o un título del ranking) para abrirla, luego “Editar” para cambiarla. Pon la portada con “Buscar portada” o “Subir portada”, y después estado, nota (valen medios puntos como 7,5), reseña y géneros.`,`Toca numa ficha (ou num título do ranking) para a abrir e depois em “Editar” para a alterar. Define a capa com “Procurar capa” ou “Carregar capa” e depois estado, nota (servem meios pontos como 7,5), crítica e géneros.`,`エントリー(またはランキングのタイトル)をタップして開き、「編集」で変更します。「カバーを探す」か「カバーをアップロード」でカバーを設定し、続けてステータス、評価(7.5のような0.5刻みもOK)、レビュー、ジャンルを入力します。`],
'tour.7.t':[`Seasons`,`Stagioni`,`Temporadas`,`Temporadas`,`シーズン`],
'tour.7.x':[`Inside an entry, add seasons by hand or search them online, and track watched / total episodes with + and −. Each season can have its own cover.`,`Dentro una scheda puoi aggiungere le stagioni a mano o cercarle online e tenere traccia degli episodi visti / totali con + e −. Ogni stagione può avere la sua copertina.`,`Dentro de una ficha puedes añadir temporadas a mano o buscarlas en línea, y seguir los episodios vistos / totales con + y −. Cada temporada puede tener su propia portada.`,`Dentro de uma ficha podes adicionar temporadas à mão ou procurá-las online e acompanhar os episódios vistos / totais com + e −. Cada temporada pode ter a sua própria capa.`,`エントリー内でシーズンを手動で追加するかオンラインで検索し、+と−で視聴済み/全エピソード数を記録できます。シーズンごとに専用のカバーも設定できます。`],
'tour.8.t':[`Calendar`,`Calendario`,`Calendario`,`Calendário`,`カレンダー`],
'tour.8.x':[`See which anime air each week, in your local time. Use the arrows to change week, “Today” to come back, and “Only mine” to show just the titles that are in your library or ranking.`,`Vedi quali anime escono ogni settimana, nel tuo orario locale. Usa le frecce per cambiare settimana, “Oggi” per tornare e “Solo i miei” per mostrare solo i titoli presenti nella tua libreria o classifica.`,`Mira qué anime se emiten cada semana, en tu hora local. Usa las flechas para cambiar de semana, “Hoy” para volver y “Solo los míos” para ver solo los títulos de tu biblioteca o ranking.`,`Vê que anime estreiam cada semana, na tua hora local. Usa as setas para mudar de semana, “Hoje” para voltar e “Só os meus” para mostrar apenas os títulos da tua biblioteca ou ranking.`,`毎週放送されるアニメを現地時間で確認できます。矢印で週を切り替え、「今日」で戻り、「自分のみ」でライブラリやランキングにあるタイトルだけを表示します。`],
'tour.9.t':[`Profile`,`Profilo`,`Perfil`,`Perfil`,`プロフィール`],
'tour.9.x':[`See titles per genre, your ratings, and which titles are not linked between ranking and library yet. The gear at the top right opens Settings.`,`Guarda i titoli per genere, i tuoi voti e quali titoli non sono ancora collegati tra classifica e libreria. L’ingranaggio in alto a destra apre le Impostazioni.`,`Mira los títulos por género, tus notas y qué títulos aún no están vinculados entre ranking y biblioteca. El engranaje de arriba a la derecha abre los Ajustes.`,`Vê os títulos por género, as tuas notas e que títulos ainda não estão ligados entre ranking e biblioteca. A engrenagem no canto superior direito abre as Definições.`,`ジャンル別の作品数、あなたの評価、ランキングとライブラリでまだつながっていないタイトルを確認できます。右上の歯車から設定が開きます。`],
'tour.10.t':[`Settings and backup`,`Impostazioni e backup`,`Ajustes y copia de seguridad`,`Definições e cópia de segurança`,`設定とバックアップ`],
'tour.10.x':[`Choose language, theme and tier colors, online search and the 18+ switch (off by default). Your data lives only in this browser, so download a backup from Data now and then.`,`Scegli lingua, tema e colori delle fasce, la ricerca online e l’interruttore 18+ (disattivato di default). I tuoi dati stanno solo in questo browser, quindi ogni tanto scarica un backup da Dati.`,`Elige idioma, tema y colores de los niveles, la búsqueda en línea y el interruptor 18+ (desactivado por defecto). Tus datos solo están en este navegador, así que de vez en cuando descarga una copia desde Datos.`,`Escolhe o idioma, o tema e as cores dos níveis, a pesquisa online e o interruptor 18+ (desativado por defeito). Os teus dados ficam só neste navegador, por isso descarrega uma cópia em Dados de vez em quando.`,`言語、テーマ、ティアの色、オンライン検索、18+スイッチ(初期設定はオフ)を選べます。データはこのブラウザ内にだけ保存されるので、ときどき「データ」からバックアップをダウンロードしてください。`],
'tour.11.t':[`That is all`,`È tutto`,`Eso es todo`,`É tudo`,`以上です`],
'tour.11.x':[`You can see this tour again with the “?” next to the title, or from here in Info. It only starts when you ask.`,`Puoi rivedere questo giro con il “?” accanto al titolo, oppure da qui in Info. Parte solo quando lo chiedi.`,`Puedes volver a ver este recorrido con el “?” junto al título, o desde aquí en Info. Solo empieza cuando lo pides.`,`Podes ver este percurso de novo com o “?” junto ao título, ou aqui em Info. Só começa quando pedires.`,`このツアーは、タイトル横の「?」か、ここの「情報」からいつでも見直せます。ご希望のときだけ始まります。`],
};
const STORAGE_KEY = 'anime-ranking-tiers-local';
const ORDER_KEY = 'anime-ranking-order-local';
const PROMPT_KEY = 'anime-ranking-prompt-end';
const PREFS_KEY = 'anime-ranking-ui-prefs-v2';
const LIBRARY_KEY = 'anime-ranking-library-v2';
const HISTORY_KEY = 'anime-ranking-history-v1';
const META_KEY = 'anime-ranking-meta-v1';
const DB_NAME = 'anime-ranking-db';
const DB_STORE = 'kv';
const HISTORY_PERSIST = 15;
const STATUSES = {todo:1, watching:1, done:1, dropped:1};
const statusLabel = k => t('status.' + k);
const SEARCH_CACHE_KEY = 'anime-ranking-tenrai-cache-v1';
const TENRAI_BASE = 'https://api.tenrai.org/v1';
const ANILIST_URL = 'https://graphql.anilist.co';
const ANILIST_QUERY = 'query($q:String,$adult:Boolean){Page(perPage:20){media(search:$q,type:ANIME,isAdult:$adult,sort:SEARCH_MATCH){id title{romaji english} format seasonYear episodes genres isAdult coverImage{large}}}}';
const DEFAULT_PROMPT_END = 'Based on this ranking, which new anime might I like?';
const OLD_DEFAULT_PROMPT_IT = 'In base a questa classifica, quali nuovi anime potrebbero piacermi?';
const migratePrompt = p => p === OLD_DEFAULT_PROMPT_IT ? DEFAULT_PROMPT_END : p;
const TIER_LIMIT = 5;
const GENRE_PRESETS = ['Action','Adventure','Comedy','Drama','Ecchi','Fantasy','Horror','Isekai','Mahou Shoujo','Mecha','Music','Mystery','Psychological','Romance','Sci-Fi','Seinen','Shounen','Slice of Life','Sports','Supernatural','Thriller'];
const LONG_PRESS_MS = 450;
const LONG_PRESS_SLOP = 10;
const TIER_PALETTE = [
  {name:'Green', value:'#62c985'},
  {name:'Teal', value:'#4fc4c3'},
  {name:'Blue', value:'#6da8ff'},
  {name:'Purple', value:'#b18bff'},
  {name:'Yellow', value:'#e5c94d'},
  {name:'Orange', value:'#f39b62'},
  {name:'Pink', value:'#ef7d91'}
];

/* ============ I18N ============ */
const LANGS = ['en', 'it', 'es', 'pt', 'ja'];
const LOCALES = {en:'en-GB', it:'it-IT', es:'es-ES', pt:'pt-PT', ja:'ja-JP'};
function locTag() { return LOCALES[uiPrefs.lang] || 'en-GB'; }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c])); }
function t(key, vars) {
  const row = L[key];
  let s = row ? (row[LANGS.indexOf(uiPrefs.lang)] || row[0]) : key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  return s;
}
function applyI18n() {
  document.documentElement.lang = uiPrefs.lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.getAttribute('data-i18n')); });
  ['placeholder', 'title', 'aria-label'].forEach(attr => {
    document.querySelectorAll(`[data-t-${attr}]`).forEach(el => el.setAttribute(attr, t(el.getAttribute(`data-t-${attr}`))));
  });
}
function isDefaultPrompt(p) {
  const v = String(p || '').trim();
  return L['prompt.default'].includes(v) || v === OLD_DEFAULT_PROMPT_IT;
}
function effectivePrompt() {
  const p = String(promptEnd || '').trim();
  return (!p || isDefaultPrompt(p)) ? t('prompt.default') : p;
}
function fillPromptInput() { if ($('promptInput')) $('promptInput').value = effectivePrompt(); }
function updateLangSelect() { if ($('languageSelect')) $('languageSelect').value = uiPrefs.lang; if ($('countrySelect')) $('countrySelect').value = uiPrefs.calendarZone || 'device'; }
function refreshAll() {
  applyI18n(); updateHero(); setAddMode(bulkAddMode); if (typeof syncEditorControls === 'function' && currentSection === 'entry' && entryMode === 'edit') syncEditorControls();
  render(); renderLibrary(); renderColorSettings(); renderTitles(); renderHistory(); renderPromptNotesPreview();
  updateOnlineSettings(); updateColorToggle(); updateStorageInfo(); updateBackupBanner(); updateLangSelect(); if (typeof renderSettingsHome === 'function') renderSettingsHome();
  if (currentSection === 'profile') renderStats();
  if (currentSection === 'calendar') renderCalendar();
  if (currentSection === 'discover') renderDiscover();
  const pi = $('promptInput'); if (pi && isDefaultPrompt(pi.value)) fillPromptInput();
}
function setLang(lang, silent) {
  uiPrefs.lang = LANGS.includes(lang) ? lang : 'en';
  if (!silent) savePrefs();
  refreshAll();
}

let tiers = [];
let order = [];
let promptEnd = DEFAULT_PROMPT_END;
let titlesMode = 'recent';
let history = [];
let pendingCascade = null;
let toastTimer = null;
let uiPrefs = {lang:'en', colorMode:false, tierColors:{}, collapsedTiers:[], onlineEnabled:true, adultEnabled:false, theme:'auto', calendarZone:'device', profileName:'', profileAvatar:''};
let libraryEntries = [];
let editingLibraryId = null;
let draftCoverData = '';
let draftSeasons = [];
let draftGenres = [];
let draftSynopsis = '';
let draftAnilistId = 0;
let statsGenreScope = 'library';
let seasonPick = null;
let seasonCoverTarget = null;
let entryReturn = 'library';
let entryMode = 'edit';
let onlineSearchCache = {};
let onlineRequestTimes = [];
let onlineNextAllowedAt = 0;
let onlineRequestInFlight = false;
let onlineLastRequestAt = 0;
let currentSection = 'home';
let panelOpen = false;
const onlineSearchState = {library:{version:0, query:''}, ranking:{version:0, query:''}, rename:{version:0, query:''}, libraryEditor:{version:0, query:''}, seasons:{version:0, query:''}};

const $ = id => document.getElementById(id);
const clone = v => JSON.parse(JSON.stringify(v));
const tierLabel = i => `TOP ${(i + 1) * TIER_LIMIT}`;
const normalize = v => v.trim().toLocaleLowerCase('en');
const looseKey = v => {
  const t = String(v || '');
  const k = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('en').replace(/[^\p{L}\p{N}]+/gu, '');
  return k || normalize(t);
};
function matchesQuery(title, rawQuery) {
  const q = normalize(rawQuery || '');
  if (!q) return true;
  if (normalize(title).includes(q)) return true;
  const lk = looseKey(rawQuery);
  return !!lk && looseKey(title).includes(lk);
}
function cleanTiers(value) {
  if (!Array.isArray(value) || !value.every(t => Array.isArray(t) && t.every(x => typeof x === 'string' && x.trim()))) throw new Error(t('imp.format'));
  return value.map(t => t.map(x => x.trim()));
}
function showToast(message, ms = 3000) {
  const el = $('toast'); if (!el) return;
  el.textContent = message; el.classList.remove('hidden');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.add('hidden'), ms);
}
function showStatus(message, warn) {
  if (!message) return;
  showToast(message, warn ? 9000 : 3000);
}
function syncOrder() {
  const present = new Set(tiers.flat());
  order = order.filter(t => present.has(t));
  const known = new Set(order);
  tiers.flat().forEach(t => { if (!known.has(t)) { order.push(t); known.add(t); } });
}
function restoreSnapshot(snap) {
  tiers = clone(snap.tiers); order = clone(snap.order);
  if (typeof snap.promptEnd === 'string') {
    promptEnd = migratePrompt(snap.promptEnd);
    try { localStorage.setItem(PROMPT_KEY, promptEnd); } catch (_) {}
  }
}
function saveTiers() {
  syncOrder();
  let oT = null, oO = null;
  try {
    oT = localStorage.getItem(STORAGE_KEY);
    oO = localStorage.getItem(ORDER_KEY);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tiers));
    localStorage.setItem(ORDER_KEY, JSON.stringify(order));
    return true;
  } catch (err) {
    try { oT === null ? localStorage.removeItem(STORAGE_KEY) : localStorage.setItem(STORAGE_KEY, oT); } catch (_) {}
    try { oO === null ? localStorage.removeItem(ORDER_KEY) : localStorage.setItem(ORDER_KEY, oO); } catch (_) {}
    showToast(t('save.failed'));
    return false;
  }
}
function snapshot(label = t('hist.change')) {
  history.push({...clone({tiers, order, promptEnd}), label, at: new Date().toLocaleString(locTag(), {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'})});
  if (history.length > 40) history.shift();
  persistHistory(); updateUndoButton();
}
function persistHistory() {
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-HISTORY_PERSIST))); }
  catch (_) { try { localStorage.removeItem(HISTORY_KEY); } catch (__) {} }
}
function loadHistory() {
  history = [];
  try {
    const raw = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    if (!Array.isArray(raw)) return;
    raw.forEach(snap => {
      try {
        if (!snap || !Array.isArray(snap.order)) return;
        history.push({tiers: cleanTiers(snap.tiers), order: snap.order.filter(x => typeof x === 'string'), promptEnd: typeof snap.promptEnd === 'string' ? snap.promptEnd : promptEnd, label: String(snap.label || t('hist.change')), at: String(snap.at || '')});
      } catch (_) {}
    });
  } catch (_) { history = []; }
}
function commit(message) {
  const saved = saveTiers(); bumpChanges(); render();
  showStatus(saved ? message : t('warn.notsaved'), !saved);
  updateUndoButton();
  if (panelOpen && $('panelTitle')?.textContent) {
    const t = $('panelTitle').textContent;
    setTimeout(() => showPanelFor(t), 40);
  }
  if (currentSection === 'profile') renderStats();
}
function updateUndoButton() { const b = $('undoBtn'); if (b) b.disabled = history.length === 0; }
function ensureTierExists(i) { while (tiers.length <= i) tiers.push([]); }
function allTitles() { return tiers.flat(); }
function findDuplicate(title, ignoreTitle = null) {
  const key = looseKey(title), ignore = ignoreTitle ? looseKey(ignoreTitle) : null;
  return allTitles().find(existing => { const k = looseKey(existing); return k === key && k !== ignore; });
}
function defaultTierColor(i) { return i <= 1 ? TIER_PALETTE[0].value : i === 2 ? TIER_PALETTE[4].value : TIER_PALETTE[6].value; }
function nearestPaletteColor(value) {
  if (!/^#[0-9a-f]{6}$/i.test(value || '')) return null;
  const rgb = value.slice(1).match(/../g).map(x => parseInt(x,16));
  let best = TIER_PALETTE[0], bestDistance = Infinity;
  for (const swatch of TIER_PALETTE) {
    const other = swatch.value.slice(1).match(/../g).map(x => parseInt(x,16));
    const distance = rgb.reduce((s,c,i) => s + (c-other[i])**2, 0);
    if (distance < bestDistance) { bestDistance = distance; best = swatch; }
  }
  return best.value;
}
function migrateTierColors(value) {
  const source = value && typeof value === 'object' ? value : {};
  const result = {};
  Object.entries(source).forEach(([k,c]) => { const m = nearestPaletteColor(c); if (m) result[k] = m; });
  return result;
}
function tierColor(i) {
  const saved = uiPrefs.tierColors[i];
  return TIER_PALETTE.some(x => x.value.toLowerCase() === String(saved||'').toLowerCase()) ? saved : defaultTierColor(i);
}
function savePrefs() {
  try { localStorage.setItem(PREFS_KEY, JSON.stringify(uiPrefs)); return true; }
  catch (e) { showToast(t('prefs.notsaved')); return false; }
}
let dbPromise = null;
function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (!window.indexedDB) { reject(new Error('IDB')); return; }
    let req;
    try { req = indexedDB.open(DB_NAME, 1); } catch (e) { reject(e); return; }
    req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(DB_STORE)) req.result.createObjectStore(DB_STORE); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  dbPromise.catch(() => { dbPromise = null; });
  return dbPromise;
}
function idbGet(key) { return openDb().then(db => new Promise((res, rej) => { const r = db.transaction(DB_STORE,'readonly').objectStore(DB_STORE).get(key); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); })); }
function idbSet(key, value) { return openDb().then(db => new Promise((res, rej) => { const tx = db.transaction(DB_STORE,'readwrite'); tx.objectStore(DB_STORE).put(value, key); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); })); }
async function saveLibrary() {
  try { await idbSet(LIBRARY_KEY, libraryEntries); try { localStorage.removeItem(LIBRARY_KEY); } catch (_) {} updateStorageInfo(); return true; }
  catch (_) {
    try { localStorage.setItem(LIBRARY_KEY, JSON.stringify(libraryEntries)); updateStorageInfo(); return true; }
    catch (e) { showToast(t('lib.notsaved'), 6000); return false; }
  }
}
async function persistSearchCache() {
  try { await idbSet(SEARCH_CACHE_KEY, onlineSearchCache); }
  catch (_) { try { localStorage.setItem(SEARCH_CACHE_KEY, JSON.stringify(onlineSearchCache)); } catch (__) {} }
}
function sanitizeEntry(x, notesOverride) {
  const rating = Number(x.rating);
  return {
    id: typeof x.id === 'string' && x.id ? x.id : makeId(),
    title: String(x.title).slice(0, 250),
    review: typeof x.review === 'string' ? x.review : '',
    notes: typeof notesOverride === 'string' ? notesOverride : (typeof x.notes === 'string' ? x.notes : ''),
    cover: typeof x.cover === 'string' ? x.cover : '',
    status: Object.prototype.hasOwnProperty.call(STATUSES, x.status) ? x.status : '',
    rating: Number.isFinite(rating) && rating >= 1 && rating <= 10 && Math.round(rating * 2) === rating * 2 ? rating : 0,
    updatedAt: typeof x.updatedAt === 'string' ? x.updatedAt : '',
    seasons: sanitizeSeasons(x.seasons),
    genres: sanitizeGenres(x.genres),
    synopsis: typeof x.synopsis === 'string' ? x.synopsis.slice(0, 4000) : '',
    anilistId: Number.isInteger(x.anilistId) && x.anilistId > 0 ? x.anilistId : 0
  };
}
function sanitizeGenres(arr) {
  if (!Array.isArray(arr)) return [];
  const out = [], seen = new Set();
  arr.forEach(g => {
    const name = typeof g === 'string' ? g.trim().slice(0, 40) : '';
    if (!name || seen.has(name.toLowerCase()) || out.length >= 12) return;
    seen.add(name.toLowerCase()); out.push(name);
  });
  return out;
}
function itemGenres(item) {
  const raw = [...(Array.isArray(item.genres) ? item.genres : []), ...(Array.isArray(item.explicit_genres) ? item.explicit_genres : [])];
  return sanitizeGenres(raw.map(g => typeof g === 'string' ? g : (g && (g.name || g.title)) || ''));
}
function isAdultItem(item) { return item.adult === true || /\brx\b|hentai/i.test(String(item.rating || '')); }
function clampSeason(s, i) {
  const n = v => { v = Math.floor(Number(v)); return Number.isFinite(v) && v > 0 ? Math.min(v, 9999) : 0; };
  const episodes = n(s.episodes); let watched = n(s.watched);
  if (episodes > 0 && watched > episodes) watched = episodes;
  return {id: typeof s.id === 'string' && s.id ? s.id : makeId(), title: String(s.title || t('season.n',{n:i + 1})).slice(0, 250), cover: typeof s.cover === 'string' ? s.cover : '', episodes, watched};
}
function sanitizeSeasons(arr) {
  return Array.isArray(arr) ? arr.filter(x => x && typeof x === 'object').slice(0, 60).map(clampSeason) : [];
}
function seasonProgress(entry) {
  const list = entry.seasons || []; let w = 0, t = 0;
  list.forEach(x => { w += x.watched; t += x.episodes; });
  return {w, t, count: list.length};
}
async function loadLibraryData() {
  let rawLib = null, fromLs = false;
  try { const t = localStorage.getItem(LIBRARY_KEY); if (t) { rawLib = JSON.parse(t); fromLs = true; } } catch (_) { rawLib = null; }
  if (!Array.isArray(rawLib)) { fromLs = false; try { rawLib = await idbGet(LIBRARY_KEY); } catch (_) { rawLib = null; } }
  libraryEntries = Array.isArray(rawLib) ? rawLib.filter(x => x && typeof x.title === 'string').map(x => sanitizeEntry(x)) : [];
  if (fromLs) await saveLibrary();
  let cache = null;
  try { cache = await idbGet(SEARCH_CACHE_KEY); } catch (_) { cache = null; }
  if (!cache || typeof cache !== 'object') { try { cache = JSON.parse(localStorage.getItem(SEARCH_CACHE_KEY) || 'null'); } catch (_) { cache = null; } }
  onlineSearchCache = cache && typeof cache === 'object' ? cache : {};
  try { localStorage.removeItem(SEARCH_CACHE_KEY); } catch (_) {}
}
async function requestPersistentStorage() {
  try { if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) await navigator.storage.persist(); } catch (_) {}
}
async function updateStorageInfo() {
  const el = $('storageInfo'); if (!el) return;
  const parts = [], meta = loadMeta();
  parts.push(meta.lastBackupAt ? t('bk.last',{date:formatDate(meta.lastBackupAt)}) : t('bk.none'));
  try { if (navigator.storage && navigator.storage.estimate) { const e = await navigator.storage.estimate(); if (e && e.usage != null && e.quota) parts.push(t('bk.storage',{used:(e.usage/1048576).toFixed(1), quota:Math.round(e.quota/1048576)})); } } catch (_) {}
  el.textContent = parts.join(' ');
}
function loadMeta() {
  try {
    const m = JSON.parse(localStorage.getItem(META_KEY) || '{}') || {};
    return {lastBackupAt: typeof m.lastBackupAt === 'number' ? m.lastBackupAt : 0, changes: Number.isInteger(m.changes) ? m.changes : 0, snoozeUntil: typeof m.snoozeUntil === 'number' ? m.snoozeUntil : 0};
  } catch (_) { return {lastBackupAt:0, changes:0, snoozeUntil:0}; }
}
function saveMeta(meta) { try { localStorage.setItem(META_KEY, JSON.stringify(meta)); } catch (_) {} }
function bumpChanges() { const m = loadMeta(); m.changes += 1; saveMeta(m); }
function markBackupDone() { saveMeta({lastBackupAt: Date.now(), changes: 0, snoozeUntil: 0}); updateBackupBanner(); updateStorageInfo(); }
function formatDate(ts) { return new Date(ts).toLocaleDateString(locTag(), {day:'numeric', month:'long', year:'numeric'}); }
function updateBackupBanner() {
  const el = $('backupBanner'); if (!el) return;
  const m = loadMeta();
  const hasData = allTitles().length > 0 || libraryEntries.length > 0;
  const days = m.lastBackupAt ? (Date.now() - m.lastBackupAt) / 86400000 : Infinity;
  let reason = '';
  if (hasData && m.changes > 0 && Date.now() >= m.snoozeUntil) {
    if (!m.lastBackupAt && m.changes >= 5) reason = t('bk.r.none');
    else if (m.changes >= 15) reason = t('bk.r.changes',{n:m.changes});
    else if (m.lastBackupAt && days >= 14) reason = t('bk.r.days',{n:Math.floor(days)});
  }
  el.innerHTML = '';
  if (!reason) { el.classList.add('hidden'); return; }
  const text = document.createElement('span'); text.textContent = reason;
  const actions = document.createElement('div'); actions.className = 'banner-actions';
  const now = document.createElement('button'); now.type = 'button'; now.className = 'btn btn-primary'; now.textContent = t('bk.dl');
  now.addEventListener('click', () => { showSection('settings'); openSettingsPane('data'); });
  const later = document.createElement('button'); later.type = 'button'; later.className = 'btn btn-quiet'; later.textContent = t('bk.later');
  later.addEventListener('click', () => { const meta = loadMeta(); meta.snoozeUntil = Date.now() + 3*86400000; saveMeta(meta); updateBackupBanner(); });
  actions.append(now, later); el.append(text, actions); el.classList.remove('hidden');
}
function loadUiPrefs() {
  try {
    const parsed = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
    if (parsed && typeof parsed === 'object') {
      const tierColors = migrateTierColors(parsed.tierColors);
      uiPrefs = {...uiPrefs, ...parsed, tierColors, collapsedTiers: Array.isArray(parsed.collapsedTiers) ? parsed.collapsedTiers.filter(Number.isInteger) : []};
      if (!uiPrefs.theme) uiPrefs.theme = 'auto';
    }
  } catch (_) {}
  if (!LANGS.includes(uiPrefs.lang)) uiPrefs.lang = 'en';
  if (typeof uiPrefs.calendarZone !== 'string') uiPrefs.calendarZone = 'device';
  if (uiPrefs.calendarZone !== 'device') { try { new Intl.DateTimeFormat('en',{timeZone:uiPrefs.calendarZone}); } catch (_) { uiPrefs.calendarZone = 'device'; } }
}

/* ============ RENDER TIER LIST ============ */
function render() {
  const container = $('tiers'); if (!container) return;
  container.innerHTML = '';
  const rawQuery = ($('searchInput')?.value) || '';
  const query = normalize(rawQuery);
  const libMap = libraryMap();
  let matches = 0;
  const matchTiers = [];
  tiers.forEach((titles, i) => {
    const tier = document.createElement('article');
    tier.className = 'tier' + (uiPrefs.colorMode ? ' color-mode' : '') + (uiPrefs.collapsedTiers.includes(i) ? ' is-collapsed' : '');
    tier.style.setProperty('--tier-color', tierColor(i));
    tier.dataset.drop = String(i);
    const titleMatches = titles.filter(t => matchesQuery(t, rawQuery));
    if (query && titleMatches.length) { tier.classList.add('is-search-match'); tier.classList.remove('is-collapsed'); matchTiers.push(tierLabel(i)); }

    const head = document.createElement('div'); head.className = 'tier-head';
    const titleWrap = document.createElement('div'); titleWrap.className = 'tier-title';
    const toggle = document.createElement('button');
    toggle.type = 'button'; toggle.className = 'tier-toggle';
    toggle.setAttribute('aria-expanded', String(!uiPrefs.collapsedTiers.includes(i) || !!(query && titleMatches.length)));
    const chevron = document.createElement('span'); chevron.className = 'tier-chevron'; chevron.textContent = '▼';
    const label = document.createElement('div'); label.className = 'tier-label'; label.textContent = tierLabel(i);
    toggle.append(chevron, label);
    titleWrap.append(toggle);
    const count = document.createElement('span'); count.className = 'tier-count'; count.textContent = `${titles.length}/${TIER_LIMIT}`;
    head.append(titleWrap, count);

    let swipeStart = null;
    head.addEventListener('pointerdown', (ev) => {
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      swipeStart = { y: ev.clientY, x: ev.clientX, moved: false, collapsed: uiPrefs.collapsedTiers.includes(i), pointerId: ev.pointerId };
      try { head.setPointerCapture?.(ev.pointerId); } catch (_) {}
      head.style.cursor = 'grabbing';
    });
    head.addEventListener('pointermove', (ev) => {
      if (!swipeStart || ev.pointerId !== swipeStart.pointerId) return;
      const dy = ev.clientY - swipeStart.y;
      const dx = ev.clientX - swipeStart.x;
      if (!swipeStart.moved && Math.hypot(dx, dy) < 6) return;
      swipeStart.moved = true;
      const isCollapsed = swipeStart.collapsed;
      const validDelta = isCollapsed ? Math.max(0, dy) : Math.max(0, -dy);
      const progress = Math.min(1, validDelta / 120);
      const translate = isCollapsed ? validDelta : -validDelta;
      head.style.transform = `translateY(${translate * 0.6}px)`;
      tier.style.opacity = String(1 - progress * 0.35);
    }, { passive: true });
    function finishHeadSwipe(ev, cancelled) {
      if (!swipeStart) return;
      if (ev && ev.pointerId !== swipeStart.pointerId) return;
      const dy = (ev && typeof ev.clientY === 'number' ? ev.clientY : swipeStart.y) - swipeStart.y;
      const dx = (ev && typeof ev.clientX === 'number' ? ev.clientX : swipeStart.x) - swipeStart.x;
      const wasMoved = swipeStart.moved;
      const wasCollapsed = swipeStart.collapsed;
      head.style.transform = '';
      tier.style.opacity = '';
      head.style.cursor = 'grab';
      swipeStart = null;
      if (cancelled) return;
      const threshold = 40;
      const shouldToggle = wasMoved && (wasCollapsed
        ? dy > threshold && Math.abs(dy) > Math.abs(dx)
        : dy < -threshold && Math.abs(dy) > Math.abs(dx));
      if (shouldToggle || !wasMoved) {
        uiPrefs.collapsedTiers = wasCollapsed
          ? uiPrefs.collapsedTiers.filter(n => n !== i)
          : [...uiPrefs.collapsedTiers, i];
        savePrefs(); render();
      }
    }
    head.addEventListener('pointerup', (ev) => finishHeadSwipe(ev, false));
    head.addEventListener('pointercancel', (ev) => finishHeadSwipe(ev, true));
    tier.append(head);

    const chips = document.createElement('div'); chips.className = 'chips';
    titles.forEach((name, idx) => {
      const match = matchesQuery(name, rawQuery);
      if (query && match) matches++;
      const chip = document.createElement('div');
      chip.className = 'chip' + (query && match ? ' is-match' : '');
      const hasCard = libMap.has(looseKey(name));
      const nameEl = document.createElement('button');
      nameEl.type = 'button'; nameEl.className = 'chip-title'; nameEl.textContent = name;
      nameEl.title = hasCard ? t('chip.open') : t('chip.create');
      const actions = document.createElement('span'); actions.className = 'chip-actions';
      const libBtn = document.createElement('button');
      libBtn.className = 'icon-btn' + (hasCard ? ' has-card' : ''); libBtn.type = 'button';
      libBtn.title = hasCard ? t('chip.open') : t('chip.create');
      libBtn.setAttribute('aria-label', libBtn.title);
      libBtn.innerHTML = hasCard ? '✓' : '▣';
      libBtn.addEventListener('click', (e) => { e.stopPropagation(); openLibraryFor(name); });
      const renameBtn = document.createElement('button');
      renameBtn.className = 'icon-btn'; renameBtn.type = 'button'; renameBtn.title = t('chip.rename');
      renameBtn.textContent = '✎';
      renameBtn.addEventListener('click', (e) => { e.stopPropagation(); openRename(i, idx); });
      const removeBtn = document.createElement('button');
      removeBtn.className = 'icon-btn remove'; removeBtn.type = 'button'; removeBtn.title = t('chip.remove');
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!confirm(t('confirm.remove',{name}))) return;
        snapshot(t('snap.removed',{name})); tiers[i].splice(idx, 1); commit(t('removed',{name}));
      });
      actions.append(libBtn, renameBtn, removeBtn);
      chip.append(nameEl, actions);

      nameEl.addEventListener('contextmenu', ev => ev.preventDefault());
      nameEl.addEventListener('pointerdown', e => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        const isTouch = e.pointerType !== 'mouse';
        const slop = isTouch ? LONG_PRESS_SLOP : 6;
        const startX = e.clientX, startY = e.clientY, pid = e.pointerId;
        const last = {pointerId: pid, clientX: startX, clientY: startY, preventDefault() {}};
        let done = false, timer = null;
        try { nameEl.setPointerCapture(pid); } catch (_) {}
        const cleanup = () => {
          done = true; clearTimeout(timer);
          nameEl.removeEventListener('pointermove', onMove);
          nameEl.removeEventListener('pointerup', onUp);
          nameEl.removeEventListener('pointercancel', onCancel);
        };
        const onMove = (ev) => {
          if (ev.pointerId !== pid || done) return;
          last.clientX = ev.clientX; last.clientY = ev.clientY;
          if (Math.hypot(ev.clientX - startX, ev.clientY - startY) <= slop) return;
          cleanup();
          if (!isTouch) startDrag(ev, i, idx, chip);
        };
        const onUp = (ev) => {
          if (ev.pointerId !== pid || done) return;
          const near = Math.hypot(ev.clientX - startX, ev.clientY - startY) <= slop;
          cleanup();
          if (near) openPanelFor(name);
        };
        const onCancel = (ev) => { if (ev.pointerId === pid) cleanup(); };
        nameEl.addEventListener('pointermove', onMove);
        nameEl.addEventListener('pointerup', onUp);
        nameEl.addEventListener('pointercancel', onCancel);
        if (isTouch) timer = setTimeout(() => {
          if (done) return;
          cleanup();
          startDrag(last, i, idx, chip);
          if (drag) {
            activateDrag(); positionGhost(); updateDropTarget();
            try { navigator.vibrate?.(15); } catch (_) {}
          }
        }, LONG_PRESS_MS);
      });
      chips.append(chip);
    });
    for (let j = titles.length; j < TIER_LIMIT; j++) {
      const slot = document.createElement('span'); slot.className = 'empty-slot'; slot.textContent = t('free.slot'); chips.append(slot);
    }
    tier.append(chips); container.append(tier);
  });
  if (!tiers.length) {
    const empty = document.createElement('div'); empty.className = 'empty-state';
    empty.innerHTML = esc(t('tier.empty')) + '<div class="empty-actions"><button class="btn btn-primary" type="button" id="emptyAddBtn">' + esc(t('add.btn')) + '</button><button class="btn btn-secondary" type="button" id="emptyLoadBtn">' + esc(t('load.backup')) + '</button></div>';
    container.append(empty);
    setTimeout(() => {
      $('emptyAddBtn')?.addEventListener('click', () => openAddDialog());
      $('emptyLoadBtn')?.addEventListener('click', () => $('fileInput')?.click());
    }, 0);
  }
  const newZone = $('newTierZone');
  if (newZone) newZone.textContent = t('drag.new',{tier:tierLabel(tiers.length)});
  updateHero();
  if ($('searchMeta')) $('searchMeta').textContent = query ? (matches ? t(matches === 1 ? 'found.one' : 'found.other', {n:matches, tiers:matchTiers.join(', ')}) : t('found.none')) : t('search.meta');
  populateTierSelect(); updateUndoButton(); updateBackupBanner(); updateToggleTiers();
}
function populateTierSelect() {
  const select = $('tierSelect'); if (!select) return;
  const old = select.value;
  select.innerHTML = '';
  for (let i = 0; i <= tiers.length; i++) {
    const opt = document.createElement('option'); opt.value = i;
    opt.textContent = `${tierLabel(i)}${i < tiers.length ? ` (${tiers[i].length}/${TIER_LIMIT})` : ` (${t('tier.new')})`}`;
    select.append(opt);
  }
  if ([...select.options].some(o => o.value === old)) select.value = old;
}
function openOverlay(id) { const el = $(id); if (el) el.classList.add('open'); }
function closeOverlay(id) { const el = $(id); if (el) el.classList.remove('open'); }
function updateDuplicateWarning() {
  const value = $('titleInput')?.value.trim() || '';
  const duplicate = value ? findDuplicate(value) : undefined;
  const w = $('duplicateWarning'); if (w) w.textContent = duplicate ? t('dup.list',{title:duplicate}) : '';
  const b = $('confirmAdd'); if (b) b.disabled = !value || !!duplicate;
}
let lastAddTier = null;
let bulkAddMode = false;
function setAddMode(enabled) {
  bulkAddMode = !!enabled;
  if ($('titleInput')) $('titleInput').placeholder = bulkAddMode ? 'Frieren\nBlue Lock\nDan Da Dan' : t('add.ph');
  if ($('addTitle')) $('addTitle').textContent = bulkAddMode ? t('add.title.bulk') : t('add.title');
  if ($('addDescription')) $('addDescription').textContent = bulkAddMode ? t('add.desc.bulk') : t('add.desc');
  if ($('titleInputHelp')) $('titleInputHelp').textContent = bulkAddMode ? t('bulk.help') : t('add.help');
  if ($('confirmAdd')) $('confirmAdd').textContent = bulkAddMode ? t('add') : t('continue');
  if ($('duplicateWarning')) $('duplicateWarning').textContent = '';
  if (bulkAddMode) { clearOnlineSearch('ranking'); updateBulkAddMeta(); }
  else updateDuplicateWarning();
}
function parseInlineBulkTitles() {
  const input = $('titleInput'); if (!input) return {accepted:[], skipped:[]};
  const seen = new Set(allTitles().map(looseKey)), accepted = [], skipped = [];
  input.value.split(/\r?\n/).forEach(raw => {
    const title = raw.trim(); if (!title) return;
    const key = looseKey(title);
    if (seen.has(key)) { skipped.push(title); return; }
    seen.add(key); accepted.push(title);
  });
  return {accepted, skipped};
}
function updateBulkAddMeta() {
  const {accepted, skipped} = parseInlineBulkTitles();
  if ($('duplicateWarning')) $('duplicateWarning').textContent = (skipped.length ? t('bulk.readyd',{n:accepted.length, d:skipped.length}) : t('bulk.ready',{n:accepted.length}));
  if ($('confirmAdd')) $('confirmAdd').disabled = accepted.length === 0;
}
function openAddDialog(pref = '') {
  clearOnlineSearch('ranking');
  if ($('bulkModeToggle')) $('bulkModeToggle').checked = false;
  setAddMode(false);
  if ($('titleInput')) $('titleInput').value = pref;
  populateTierSelect();
  if (lastAddTier !== null && lastAddTier <= tiers.length && $('tierSelect')) $('tierSelect').value = String(lastAddTier);
  updateDuplicateWarning(); openOverlay('addOverlay'); $('titleInput')?.focus();
}
$('addBtn')?.addEventListener('click', () => openAddDialog());
$('bulkModeToggle')?.addEventListener('change', e => { setAddMode(e.target.checked); $('titleInput')?.focus(); });
$('titleInput')?.addEventListener('input', () => { if (bulkAddMode) updateBulkAddMeta(); else updateDuplicateWarning(); });
$('cancelAdd')?.addEventListener('click', () => closeOverlay('addOverlay'));
$('confirmAdd')?.addEventListener('click', () => {
  const tierIdx = Number($('tierSelect')?.value || 0);
  if (bulkAddMode) {
    const {accepted, skipped} = parseInlineBulkTitles(); if (!accepted.length) { updateBulkAddMeta(); return; }
    snapshot(t('snap.bulk',{n:accepted.length})); let cursor = tierIdx;
    for (const title of accepted) { while(true) { ensureTierExists(cursor); if (tiers[cursor].length < TIER_LIMIT) { tiers[cursor].push(title); break; } cursor++; } }
    lastAddTier = tierIdx; closeOverlay('addOverlay'); commit(skipped.length ? t('bulk.addedd',{n:accepted.length, d:skipped.length}) : t('bulk.added',{n:accepted.length})); return;
  }
  const title = ($('titleInput')?.value || '').trim(); if (!title) return;
  if (findDuplicate(title)) { updateDuplicateWarning(); return; }
  closeOverlay('addOverlay'); snapshot(t('snap.add')); lastAddTier = tierIdx; startCascadeInsert(title, tierIdx, []);
});
$('undoBtn')?.addEventListener('click', () => {
  if (!history.length) return;
  restoreSnapshot(history.pop()); persistHistory();
  const saved = saveTiers(); render();
  showStatus(saved ? t('undone') : t('warn.short'), !saved);
});
$('resetBtn')?.addEventListener('click', () => {
  if (!tiers.length) { showToast(t('empty.already')); return; }
  if (!confirm(t('confirm.clear'))) return;
  snapshot(t('snap.clear')); tiers = []; commit(t('cleared'));
});
$('resetAllBtn')?.addEventListener('click', () => {
  if (!tiers.length) { showToast(t('empty.already')); return; }
  if (!confirm(t('confirm.clear'))) return;
  snapshot(t('snap.clear')); tiers = []; commit(t('cleared'));
});
function startCascadeInsert(title, tierIdx, log, orig = title, verb = 'added', from = null) {
  ensureTierExists(tierIdx);
  if (findDuplicate(title)) { showToast(t('dup.inlist',{title})); return; }
  if (tiers[tierIdx].length < TIER_LIMIT) {
    tiers[tierIdx].push(title);
    const line = cascLine(title, orig, verb, tierIdx, from);
    const lines = log.concat([line]);
    finishCascade(title === orig ? t('casc.' + verb + '.m', {title, tier:tierLabel(tierIdx)}) : t('casc.done'), lines);
    return;
  }
  pendingCascade = {title, tierIdx, log, orig, verb, from};
  render(); showCascadeModal();
}
function cascLine(title, orig, verb, tierIdx, from) {
  return title === orig ? t('casc.' + verb, {title, tier:tierLabel(tierIdx)}) : t('casc.down', {title, from:tierLabel(from), tier:tierLabel(tierIdx)});
}
function finishCascade(message, lines) {
  commit(message);
  if (lines.length > 1) showSummary(lines);
}
function showSummary(lines) {
  const ul = $('summaryList'); if (!ul) return; ul.innerHTML = '';
  lines.forEach(line => { const li = document.createElement('li'); li.textContent = line; ul.append(li); });
  openOverlay('summaryOverlay'); $('summaryOk')?.focus();
}
$('summaryOk')?.addEventListener('click', () => closeOverlay('summaryOverlay'));
$('summaryUndo')?.addEventListener('click', () => { closeOverlay('summaryOverlay'); $('undoBtn')?.click(); });
function showCascadeModal() {
  if (!pendingCascade) return;
  const {title, tierIdx, log, orig, verb, from} = pendingCascade;
  if ($('cascadeTitle')) $('cascadeTitle').textContent = t('casc.full',{tier:tierLabel(tierIdx)});
  if ($('cascadeDesc')) $('cascadeDesc').textContent = t('casc.desc',{title, next:tierLabel(tierIdx + 1)});
  const opts = $('cascadeOptions'); if (!opts) return;
  opts.innerHTML = '';
  tiers[tierIdx].forEach((existingTitle, idx) => {
    const btn = document.createElement('button'); btn.className = 'option-card'; btn.type = 'button';
    btn.textContent = existingTitle;
    btn.title = t('casc.moves',{title:existingTitle, next:tierLabel(tierIdx + 1)});
    btn.addEventListener('click', () => {
      if (!pendingCascade) return;
      closeOverlay('cascadeOverlay'); pendingCascade = null;
      tiers[tierIdx][idx] = title;
      const entering = [cascLine(title, orig, verb, tierIdx, from)];
      startCascadeInsert(existingTitle, tierIdx + 1, log.concat(entering), orig, verb, tierIdx);
    });
    opts.append(btn);
  });
  const direct = document.createElement('button'); direct.className = 'option-card cascade-direct'; direct.type = 'button';
  direct.textContent = t('casc.send',{title});
  direct.addEventListener('click', () => {
    if (!pendingCascade) return;
    const from = pendingCascade.from;
    closeOverlay('cascadeOverlay'); pendingCascade = null;
    startCascadeInsert(title, tierIdx + 1, log, orig, verb, from);
  });
  opts.append(direct); openOverlay('cascadeOverlay');
}
$('cancelCascade')?.addEventListener('click', () => {
  closeOverlay('cascadeOverlay'); pendingCascade = null;
  if (history.length) { restoreSnapshot(history.pop()); persistHistory(); saveTiers(); render(); }
  showStatus(t('undone')); updateUndoButton();
});
let renaming = null;
function openRename(tierIdx, idx) {
  renaming = {tierIdx, idx, title: tiers[tierIdx][idx]};
  if ($('renameInput')) $('renameInput').value = renaming.title;
  clearOnlineSearch('rename');
  if ($('renameOnlineSearchStatus')) $('renameOnlineSearchStatus').textContent = '';
  if ($('renameOnlineResults')) $('renameOnlineResults').innerHTML = '';
  if ($('renameWarning')) $('renameWarning').textContent = '';
  if ($('confirmRename')) $('confirmRename').disabled = true;
  openOverlay('renameOverlay'); $('renameInput')?.focus(); $('renameInput')?.select();
}
function updateRenameState() {
  if (!renaming) return;
  const value = ($('renameInput')?.value || '').trim();
  const dup = value ? findDuplicate(value, renaming.title) : undefined;
  if ($('renameWarning')) $('renameWarning').textContent = dup ? t('dup.exists',{title:dup}) : '';
  if ($('confirmRename')) $('confirmRename').disabled = !value || !!dup || value === renaming.title;
}
$('renameInput')?.addEventListener('input', updateRenameState);
$('cancelRename')?.addEventListener('click', () => { clearOnlineSearch('rename'); closeOverlay('renameOverlay'); renaming = null; });
$('confirmRename')?.addEventListener('click', () => {
  if (!renaming) return;
  const value = ($('renameInput')?.value || '').trim(), {tierIdx, idx, title} = renaming;
  if (!value || value === title || findDuplicate(value, title)) return;
  clearOnlineSearch('rename'); closeOverlay('renameOverlay'); renaming = null;
  snapshot(t('snap.renamed',{title})); tiers[tierIdx][idx] = value; order = order.map(t => t === title ? value : t);
  commit(`"${title}" → "${value}".`);
});

/* ============ DRAG ============ */
let drag = null;
function startDrag(e, tierIdx, idx, chipEl) {
  if (drag) return;
  try { e.preventDefault(); } catch (_) {}
  drag = {tierIdx, idx, title: tiers[tierIdx][idx], chip: chipEl, pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, x: e.clientX, y: e.clientY, active: false, ghost: null, target: null, raf: 0};
  window.addEventListener('pointermove', onDragMove);
  window.addEventListener('pointerup', onDragEnd);
  window.addEventListener('pointercancel', cancelDrag);
}
function onDragMove(e) {
  if (!drag || e.pointerId !== drag.pointerId) return;
  drag.x = e.clientX; drag.y = e.clientY;
  if (!drag.active) {
    if (Math.hypot(drag.x - drag.startX, drag.y - drag.startY) < 6) return;
    activateDrag();
  }
  positionGhost(); updateDropTarget();
}
function activateDrag() {
  drag.active = true;
  const ghost = document.createElement('div'); ghost.className = 'drag-ghost'; ghost.textContent = drag.title;
  document.body.append(ghost); drag.ghost = ghost;
  drag.chip.classList.add('is-dragging');
  document.body.classList.add('is-dragging');
  drag.blockScroll = ev => { if (ev.cancelable) ev.preventDefault(); };
  document.addEventListener('touchmove', drag.blockScroll, {passive:false});
  drag.raf = requestAnimationFrame(dragLoop);
}
function positionGhost() { if (drag && drag.ghost) drag.ghost.style.transform = `translate(${drag.x - 24}px, ${drag.y - 18}px)`; }
function updateDropTarget() {
  const el = document.elementFromPoint(drag.x, drag.y);
  let zone = el ? el.closest('[data-drop]') : null;
  if (zone && zone.dataset.drop === String(drag.tierIdx)) zone = null;
  if (zone === drag.target) return;
  if (drag.target) drag.target.classList.remove('drop-target');
  drag.target = zone;
  if (zone) zone.classList.add('drop-target');
}
function dragLoop() {
  if (!drag || !drag.active) return;
  const edge = 90, maxSpeed = 18;
  const up = Math.min(1, Math.max(0, (edge - drag.y) / edge));
  const down = Math.min(1, Math.max(0, (drag.y - (window.innerHeight - edge)) / edge));
  const dy = Math.round((down - up) * maxSpeed);
  if (dy) { window.scrollBy(0, dy); updateDropTarget(); }
  drag.raf = requestAnimationFrame(dragLoop);
}
function endDragUI() {
  cancelAnimationFrame(drag.raf);
  if (drag.blockScroll) document.removeEventListener('touchmove', drag.blockScroll);
  if (drag.ghost) drag.ghost.remove();
  if (drag.chip) drag.chip.classList.remove('is-dragging');
  if (drag.target) drag.target.classList.remove('drop-target');
  document.body.classList.remove('is-dragging');
  window.removeEventListener('pointermove', onDragMove);
  window.removeEventListener('pointerup', onDragEnd);
  window.removeEventListener('pointercancel', cancelDrag);
}
function cancelDrag() { if (!drag) return; endDragUI(); drag = null; }
function onDragEnd(e) {
  if (!drag || e.pointerId !== drag.pointerId) return;
  if (drag.active) { drag.x = e.clientX; drag.y = e.clientY; updateDropTarget(); }
  const d = drag, zone = d.target;
  endDragUI(); drag = null;
  if (!d.active || !zone) return;
  const dest = zone.dataset.drop === 'new' ? tiers.length : Number(zone.dataset.drop);
  snapshot(t('snap.moved',{title:d.title})); tiers[d.tierIdx].splice(d.idx, 1);
  ensureTierExists(dest);
  startCascadeInsert(d.title, dest, [], d.title, 'moved');
}

/* ============ PANEL / PREVIEW ============ */
function openPanelFor(title) {
  const isDesktop = window.matchMedia('(min-width: 1100px)').matches;
  if (isDesktop) { showPanelFor(title); return; }
  openEntryByTitle(title);
}
function showPanelFor(title) {
  if (!window.matchMedia('(min-width: 1100px)').matches) return;
  if ($('panelEmpty')) $('panelEmpty').classList.add('hidden');
  if ($('panelContent')) $('panelContent').classList.remove('hidden');
  panelOpen = true;
  if ($('panelTitle')) $('panelTitle').textContent = title;
  const rank = rankingMap().get(looseKey(title));
  const entry = libraryMap().get(looseKey(title));
  if ($('panelSubtitle')) $('panelSubtitle').textContent = rank !== undefined ? t('in.tier',{tier:tierLabel(rank)}) + (entry ? ' · ' + t('has.entry') : '') : '';
  const actions = $('panelActions'); if (!actions) return;
  actions.innerHTML = '';
  const addAct = (label, icon, cls, fn) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = `btn ${cls}`;
    b.innerHTML = `<span>${icon}</span><span>${label}</span>`; b.addEventListener('click', fn);
    actions.append(b);
  };
  if (entry) addAct(t('chip.open'), '↗', 'btn-secondary', () => openEntryView(entry));
  else addAct(t('chip.create'), '▣', 'btn-secondary', () => openLibraryFor(title));
  if (rank !== undefined) {
    addAct(t('chip.rename'), '✎', 'btn-quiet', () => {
      const i = tiers.findIndex(t => t.includes(title));
      openRename(i, tiers[i].indexOf(title));
    });
    addAct(t('chip.remove'), '×', 'btn-danger', () => {
      if (!confirm(t('confirm.remove',{name:title}))) return;
      const i = tiers.findIndex(t => t.includes(title));
      const idx = tiers[i].indexOf(title);
      snapshot(t('snap.removed',{name:title})); tiers[i].splice(idx, 1); commit(t('removed',{name:title}));
      closePanel();
    });
  }
  const meta = $('panelMeta'); if (!meta) return;
  meta.innerHTML = '';
  const addMeta = (label, text) => {
    const box = document.createElement('div');
    const strong = document.createElement('strong'); strong.textContent = label;
    const p = document.createElement('p'); p.textContent = text;
    box.append(strong, p); meta.append(box);
  };
  if (entry?.cover) { const img = document.createElement('img'); img.className = 'panel-cover'; img.src = entry.cover; img.alt = ''; meta.append(img); }
  if (entry?.status) addMeta(t('field.status'), statusLabel(entry.status));
  if (entry?.rating) addMeta(t('field.rating'), `${entry.rating}/10`);
  if (entry?.review) addMeta(t('field.review'), entry.review);
  if (entry?.notes) addMeta(t('field.notes'), entry.notes);
  if (!meta.children.length) {
    const p = document.createElement('p'); p.style.cssText = 'font-size:.8rem;color:var(--muted)';
    p.textContent = t('panel.nolink'); meta.append(p);
  }
}
function closePanel() {
  panelOpen = false;
  if ($('panelContent')) $('panelContent').classList.add('hidden');
  if ($('panelEmpty')) $('panelEmpty').classList.remove('hidden');
}

/* ============ LIBRARY ============ */
function makeId() { return 'lib-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,9); }
function rankingMap() {
  const m = new Map();
  tiers.forEach((titles, i) => titles.forEach(t => { const k = looseKey(t); if (!m.has(k)) m.set(k, i); }));
  return m;
}
function libraryMap() {
  const m = new Map();
  libraryEntries.forEach(e => { const k = looseKey(e.title); if (!m.has(k)) m.set(k, e); });
  return m;
}
function seasonsText(sp) {
  return t(sp.count === 1 ? 'seasons.one' : 'seasons.other', {n:sp.count}) + (sp.t ? ` · ${sp.w}/${sp.t} ${t('ep')}` : sp.w ? ` · ${sp.w} ${t('ep')}` : '');
}
function makeBadge(text, cls, asButton = false) {
  const b = document.createElement(asButton ? 'button' : 'span');
  b.className = 'badge ' + cls; b.textContent = text;
  if (asButton) b.type = 'button';
  return b;
}
function goToRanking(title) {
  showSection('home');
  const input = $('searchInput'); if (!input) return;
  input.value = title; input.dispatchEvent(new Event('input'));
}
function openLibraryFor(title) {
  const entry = libraryMap().get(looseKey(title));
  if (entry) openEntryView(entry); else openLibraryEditor(null, title);
}
function createLibraryCard(entry) {
  const card = document.createElement('article'); card.className = 'lib-card';
  if (entry.cover) {
    const img = document.createElement('img'); img.className = 'lib-cover'; img.src = entry.cover; img.alt = ''; img.loading = 'lazy'; card.append(img);
  } else {
    const ph = document.createElement('div'); ph.className = 'lib-cover-ph'; ph.textContent = '▧'; card.append(ph);
  }
  const body = document.createElement('div'); body.className = 'lib-body';
  const title = document.createElement('h3'); title.className = 'lib-title'; title.textContent = entry.title; body.append(title);
  const badges = document.createElement('div'); badges.className = 'lib-badges';
  if (entry.status) badges.append(makeBadge(statusLabel(entry.status), 'st-' + entry.status));
  if (entry.rating) badges.append(makeBadge(`★ ${entry.rating}/10`, 'rating'));
  const sp = seasonProgress(entry);
  if (sp.count) badges.append(makeBadge(seasonsText(sp), 'badge-season'));
  const rank = rankingMap().get(looseKey(entry.title));
  if (rank !== undefined) {
    const b = makeBadge(t('in.tier',{tier:tierLabel(rank)}), 'badge-rank', true);
    b.addEventListener('click', (e) => { e.stopPropagation(); goToRanking(entry.title); });
    badges.append(b);
  } else {
    const b = makeBadge(t('add'), 'badge-add', true);
    b.addEventListener('click', (e) => { e.stopPropagation(); showSection('home'); openAddDialog(entry.title); });
    badges.append(b);
  }
  body.append(badges);
  if (entry.genres && entry.genres.length) { const m = document.createElement('div'); m.className = 'lib-meta'; m.textContent = entry.genres.join(' · '); body.append(m); }
  if (entry.review) { const r = document.createElement('div'); r.className = 'lib-review'; r.textContent = entry.review; body.append(r); }
  if (entry.notes) { const m = document.createElement('div'); m.className = 'lib-meta'; m.textContent = t('has.notes'); body.append(m); }
  card.append(body);
  card.addEventListener('click', (e) => {
    if (e.target.closest('.badge')) return;
    openEntryByTitle(entry.title);
  });
  return card;
}
function openEntryByTitle(title) {
  openEntryView(libraryMap().get(looseKey(title)) || null, title);
}
function setEntryMode(mode) {
  entryMode = mode;
  $('entryView')?.classList.toggle('hidden', mode !== 'view');
  $('entryEdit')?.classList.toggle('hidden', mode !== 'edit');
}
function entryCard(heading) {
  const card = document.createElement('div'); card.className = 'entry-card';
  const h = document.createElement('h3'); h.className = 'entry-h'; h.textContent = heading; card.append(h);
  return card;
}
function openEntryView(entry, title = '') {
  const name = entry ? entry.title : title;
  editingLibraryId = entry ? entry.id : null;
  setEntryMode('view');
  if ($('libraryEditTitle')) $('libraryEditTitle').textContent = t('entry.title');
  const box = $('entryView'); if (!box) return; box.innerHTML = '';
  const hero = document.createElement('div'); hero.className = 'entry-card entry-hero';
  const cover = document.createElement('div'); cover.className = 'entry-cover';
  if (entry && entry.cover) { const im = document.createElement('img'); im.src = entry.cover; im.alt = ''; cover.append(im); } else cover.textContent = '▧';
  const main = document.createElement('div'); main.className = 'entry-hero-main';
  const h = document.createElement('h3'); h.className = 'entry-view-title'; h.textContent = name; main.append(h);
  const badges = document.createElement('div'); badges.className = 'entry-view-badges';
  const rank = rankingMap().get(looseKey(name));
  if (entry) {
    if (entry.status) badges.append(makeBadge(statusLabel(entry.status), 'st-' + entry.status));
    if (entry.rating) badges.append(makeBadge(`★ ${entry.rating}/10`, 'rating'));
  }
  if (rank !== undefined) badges.append(makeBadge(t('in.tier',{tier:tierLabel(rank)}), 'badge-rank'));
  if (entry) {
    const sp = seasonProgress(entry);
    if (sp.count) badges.append(makeBadge(seasonsText(sp), 'badge-season'));
  }
  main.append(badges);
  if (entry && entry.genres && entry.genres.length) {
    const g = document.createElement('div'); g.className = 'genre-chips'; g.style.marginTop = '8px';
    entry.genres.forEach(n => { const c = document.createElement('span'); c.className = 'genre-chip'; c.textContent = n; g.append(c); });
    main.append(g);
  }
  hero.append(cover, main); box.append(hero);
  if (entry) box.append(buildPlotCard(entry));
  if (!entry) {
    const c = entryCard(t('entry.noyet')); const p = document.createElement('div'); p.className = 'pv-review'; p.textContent = t('entry.noentry'); c.append(p); box.append(c);
  } else {
    if (entry.review) { const c = entryCard(t('field.review')); const p = document.createElement('div'); p.className = 'pv-review'; p.textContent = entry.review; c.append(p); box.append(c); }
    if (entry.notes) { const c = entryCard(t('field.notes')); const p = document.createElement('div'); p.className = 'pv-review'; p.textContent = entry.notes; c.append(p); box.append(c); }
    if ((entry.seasons || []).length) {
      const c = entryCard(t('ent.seasons'));
      entry.seasons.forEach(x => {
        const row = document.createElement('div'); row.className = 'season-row';
        if (x.cover) { const im = document.createElement('img'); im.className = 'season-thumb'; im.src = x.cover; im.alt = ''; row.append(im); }
        else { const ph = document.createElement('div'); ph.className = 'season-thumb'; ph.textContent = '▧'; row.append(ph); }
        const m = document.createElement('div'); m.className = 'season-main';
        const tt = document.createElement('div'); tt.className = 'season-view-title'; tt.textContent = x.title;
        const info = document.createElement('small'); info.textContent = t('ep.watched',{w:x.watched, tot:x.episodes ? ' / ' + x.episodes : ''});
        m.append(tt, info);
        if (x.episodes) { const bar = document.createElement('div'); bar.className = 'bar'; const f = document.createElement('span'); f.style.width = Math.round(x.watched / x.episodes * 100) + '%'; bar.append(f); m.append(bar); }
        const quick = document.createElement('div'); quick.className = 'season-quick-controls';
        const less = document.createElement('button'); less.type = 'button'; less.className = 'btn btn-quiet btn-sm'; less.textContent = '−'; less.setAttribute('aria-label', t('ep.less')); less.disabled = x.watched <= 0;
        const more = document.createElement('button'); more.type = 'button'; more.className = 'btn btn-quiet btn-sm'; more.textContent = '+'; more.setAttribute('aria-label', t('ep.more')); more.disabled = x.episodes > 0 && x.watched >= x.episodes;
        const changeProgress = async delta => {
          const live = libraryEntries.find(e => e.id === entry.id); if (!live) return;
          const season = (live.seasons || []).find(z => z.id === x.id); if (!season) return;
          const previous = season.watched; season.watched = Math.max(0, Math.min(season.episodes || 9999, season.watched + delta));
          if (!(await saveLibrary())) { season.watched = previous; showToast(t('cal.link.failed')); return; }
          openEntryView(live); renderLibrary(); if (currentSection === 'profile') renderStats();
        };
        less.addEventListener('click', () => changeProgress(-1)); more.addEventListener('click', () => changeProgress(1));
        quick.append(less, more); row.append(m, quick); c.append(row);
      });
      box.append(c);
    }
  }
  const actions = document.createElement('div'); actions.className = 'entry-actions';
  const rk = document.createElement('button'); rk.type = 'button'; rk.className = 'btn btn-quiet'; rk.style.marginRight = 'auto';
  rk.textContent = rank !== undefined ? t('go.rank') : t('add.rank');
  rk.addEventListener('click', () => { if (rank !== undefined) goToRanking(name); else { showSection('home'); openAddDialog(name); } });
  const ed = document.createElement('button'); ed.type = 'button'; ed.className = 'btn btn-primary'; ed.textContent = entry ? t('edit') : t('chip.create');
  ed.addEventListener('click', () => { if (entry) openLibraryEditor(entry); else openLibraryEditor(null, name); });
  actions.append(rk, ed); box.append(actions);
  if (currentSection !== 'entry') entryReturn = currentSection;
  showSection('entry');
}
function leaveEdit() {
  const old = entryMode === 'edit' && editingLibraryId ? libraryEntries.find(x => x.id === editingLibraryId) : null;
  if (old) openEntryView(old); else closeLibraryEditor();
}
$('findCoverBtn')?.addEventListener('click', () => {
  if (!($('libraryTitleInput')?.value || '').trim()) { showToast(t('enter.title.first')); $('libraryTitleInput')?.focus(); return; }
  clearOnlineSearch('libraryEditor'); searchOnlineAnime('libraryEditor');
});
function closeLibraryEditor() {
  clearOnlineSearch('libraryEditor'); clearOnlineSearch('seasons');
  showSection(entryReturn && entryReturn !== 'entry' ? entryReturn : 'library');
}
function renderLibrary() {
  const list = $('libraryList'); if (!list) return; list.innerHTML = '';
  const rawQ = (($('libraryFilter')?.value) || '').trim(), q = normalize(rawQ);
  const statusFilter = $('libraryStatusFilter')?.value || '', sortMode = $('librarySort')?.value || 'recent';
  const genreSel = $('libraryGenreFilter');
  if (genreSel) {
    const all = [...new Set(libraryEntries.flatMap(x => x.genres || []))].sort((a,b) => a.localeCompare(b, 'en', {sensitivity:'base'}));
    const current = genreSel.value;
    genreSel.innerHTML = ''; const o0 = document.createElement('option'); o0.value = ''; o0.textContent = t('genre.all'); genreSel.append(o0);
    all.forEach(g => { const o = document.createElement('option'); o.value = g; o.textContent = g; genreSel.append(o); });
    genreSel.value = all.includes(current) ? current : '';
  }
  const genreFilter = genreSel ? genreSel.value : '';
  let filtered = libraryEntries.filter(x => (!statusFilter || (statusFilter === 'none' ? !x.status : x.status === statusFilter))
    && (!genreFilter || (x.genres || []).includes(genreFilter))
    && (!q || normalize(x.title).includes(q)));
  const byTitle = (a,b) => a.title.localeCompare(b.title, 'en', {sensitivity:'base'});
  filtered.sort(sortMode === 'title' ? byTitle : sortMode === 'rating' ? (a,b) => (b.rating - a.rating) || byTitle(a,b) : (a,b) => (b.updatedAt||'').localeCompare(a.updatedAt||''));
  filtered.forEach(e => list.append(createLibraryCard(e)));
  const total = libraryEntries.length, count = x => libraryEntries.filter(e => e.status === x).length, rated = libraryEntries.filter(x => x.rating);
  const stats = [];
  if (total) {
    stats.push(t(total === 1 ? 'entries.one' : 'entries.other', {n:total}));
    if (count('done')) stats.push(t('lib.s.done',{n:count('done')}));
    if (count('watching')) stats.push(t('lib.s.watching',{n:count('watching')}));
    if (count('todo')) stats.push(t('lib.s.todo',{n:count('todo')}));
    if (rated.length) stats.push(t('lib.s.avg',{v:(rated.reduce((s,x) => s+x.rating,0)/rated.length).toFixed(1)}));
  }
  if ($('libraryStats')) $('libraryStats').textContent = stats.join(' · ');
  updateHero();
  const empty = $('libraryEmpty');
  if (empty) {
    empty.classList.toggle('hidden', filtered.length > 0);
    empty.textContent = '';
    if (rawQ) {
      const msg = document.createElement('div'); msg.textContent = t('lib.nofound',{q:rawQ});
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-primary'; b.style.marginTop = '10px'; b.textContent = t('chip.create');
      b.addEventListener('click', () => openLibraryEditor(null, rawQ));
      empty.append(msg, b);
    } else empty.textContent = (statusFilter || genreFilter) ? t('lib.nomatch') : t('lib.empty');
  }
}
function openLibraryEditor(entry = null, prefTitle = '', prefCover = '') {
  editingLibraryId = entry ? entry.id : null;
  draftCoverData = entry ? entry.cover || '' : prefCover || '';
  if ($('libraryEditTitle')) $('libraryEditTitle').textContent = entry ? t('entry.edit') : t('entry.new');
  $('deleteLibraryEntryBtn')?.classList.toggle('hidden', !entry);
  if ($('libraryTitleInput')) $('libraryTitleInput').value = entry ? entry.title : prefTitle;
  if ($('libraryReviewInput')) $('libraryReviewInput').value = entry ? entry.review : '';
  if ($('libraryNotesInput')) $('libraryNotesInput').value = entry ? entry.notes : '';
  if ($('libraryStatusInput')) $('libraryStatusInput').value = entry ? entry.status || '' : '';
  if ($('libraryRatingInput')) $('libraryRatingInput').value = entry && entry.rating ? String(entry.rating) : '';
  if ($('libraryCoverInput')) $('libraryCoverInput').value = '';
  if ($('libraryCoverSearchStatus')) $('libraryCoverSearchStatus').textContent = '';
  if ($('libraryCoverResults')) $('libraryCoverResults').innerHTML = '';
  clearOnlineSearch('libraryEditor');
  draftSeasons = entry ? (entry.seasons || []).map(x => ({...x})) : [];
  draftGenres = entry ? [...(entry.genres || [])] : [];
  draftSynopsis = entry ? (entry.synopsis || '') : '';
  draftAnilistId = entry ? (entry.anilistId || 0) : 0;
  if ($('genreInput')) $('genreInput').value = '';
  renderGenres();
  if ($('seasonSearchInput')) $('seasonSearchInput').value = entry ? entry.title : prefTitle;
  seasonPick = null; clearOnlineSearch('seasons');
  renderCoverPreview(); renderSeasons();
  setEntryMode('edit');
  if (currentSection !== 'entry') entryReturn = currentSection;
  showSection('entry');
  if (!entry && !prefTitle) $('libraryTitleInput')?.focus();
  else if (!draftCoverData && $('libraryTitleInput')?.value.trim()) setTimeout(() => { if (currentSection === 'entry' && entryMode === 'edit' && !draftCoverData) searchOnlineAnime('libraryEditor'); }, 400);
}
function renderCoverPreview() {
  const el = $('libraryCoverPreview'); if (!el) return; el.innerHTML = '';
  if (!draftCoverData) { el.textContent = '▧'; return; }
  const img = document.createElement('img'); img.src = draftCoverData; img.alt = ''; el.append(img);
}
function renderGenres() {
  const sel = $('genreSelected'), pre = $('genrePresets'); if (!sel || !pre) return;
  sel.innerHTML = ''; pre.innerHTML = '';
  draftGenres.forEach(g => {
    const c = document.createElement('button'); c.type = 'button'; c.className = 'genre-chip on'; c.textContent = `${g} ×`; c.setAttribute('aria-label', t('remove.x',{x:g}));
    c.addEventListener('click', () => { draftGenres = draftGenres.filter(x => x !== g); renderGenres(); });
    sel.append(c);
  });
  if (!draftGenres.length) { const n = document.createElement('span'); n.className = 'field-help'; n.textContent = t('genres.none'); sel.append(n); }
  const has = new Set(draftGenres.map(x => x.toLowerCase()));
  GENRE_PRESETS.filter(g => !has.has(g.toLowerCase())).forEach(g => {
    const c = document.createElement('button'); c.type = 'button'; c.className = 'genre-chip'; c.textContent = g;
    c.addEventListener('click', () => addGenres([g]));
    pre.append(c);
  });
  if ($('genreSummary')) $('genreSummary').textContent = draftGenres.length ? `${draftGenres.length}/12` : '';
}
function addGenres(list) {
  const fixed = list.map(g => GENRE_PRESETS.find(p => p.toLowerCase() === String(g).toLowerCase()) || g);
  const before = draftGenres.length;
  draftGenres = sanitizeGenres([...draftGenres, ...fixed]);
  if (draftGenres.length === before && fixed.length && before >= 12) showToast(t('genres.limit'));
  renderGenres();
}
$('addGenreBtn')?.addEventListener('click', () => { const v = ($('genreInput')?.value || '').trim(); if (!v) return; addGenres([v]); $('genreInput').value = ''; });
$('genreInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('addGenreBtn')?.click(); } });
function renderSeasons() {
  const list = $('seasonList'); if (!list) return; list.innerHTML = '';
  draftSeasons.forEach((s, idx) => {
    const row = document.createElement('div'); row.className = 'season-row';
    const thumbBtn = document.createElement('button'); thumbBtn.type = 'button'; thumbBtn.className = 'season-thumb season-thumb-btn'; thumbBtn.setAttribute('aria-label', t('season.upcover'));
    if (s.cover) { const im = document.createElement('img'); im.src = s.cover; im.alt = ''; thumbBtn.append(im); } else thumbBtn.textContent = '▧';
    thumbBtn.addEventListener('click', () => { seasonCoverTarget = s.id; $('seasonCoverInput')?.click(); });
    row.append(thumbBtn);
    const main = document.createElement('div'); main.className = 'season-main';
    const title = document.createElement('input'); title.type = 'text'; title.value = s.title; title.maxLength = 250; title.setAttribute('aria-label', t('season.title'));
    title.addEventListener('input', () => { s.title = title.value.slice(0, 250); });
    const ctrl = document.createElement('div'); ctrl.className = 'season-ctrl';
    const minus = document.createElement('button'); minus.type = 'button'; minus.className = 'btn btn-quiet'; minus.textContent = '−'; minus.setAttribute('aria-label', t('ep.less'));
    const plus = document.createElement('button'); plus.type = 'button'; plus.className = 'btn btn-quiet'; plus.textContent = '+'; plus.setAttribute('aria-label', t('ep.more'));
    const mkNum = label => { const i = document.createElement('input'); i.type = 'number'; i.min = '0'; i.max = '9999'; i.inputMode = 'numeric'; i.setAttribute('aria-label', label); return i; };
    const watched = mkNum(t('ep.watchedlbl')), total = mkNum(t('ep.totallbl'));
    const sep = document.createElement('span'); sep.className = 'sep'; sep.textContent = '/';
    const bar = document.createElement('div'); bar.className = 'bar'; const fill = document.createElement('span'); bar.append(fill);
    const paint = (writeFields) => {
      const c = clampSeason(s, idx); s.episodes = c.episodes; s.watched = c.watched;
      if (writeFields) { watched.value = s.watched ? String(s.watched) : ''; total.value = s.episodes ? String(s.episodes) : ''; }
      fill.style.width = s.episodes ? Math.round(s.watched / s.episodes * 100) + '%' : '0';
      updateSeasonSummary();
    };
    watched.value = s.watched ? String(s.watched) : ''; total.value = s.episodes ? String(s.episodes) : '';
    watched.placeholder = '0'; total.placeholder = '?';
    watched.addEventListener('input', () => { s.watched = Number(watched.value) || 0; paint(false); });
    total.addEventListener('input', () => { s.episodes = Number(total.value) || 0; paint(false); });
    watched.addEventListener('change', () => paint(true)); total.addEventListener('change', () => paint(true));
    minus.addEventListener('click', () => { s.watched = Math.max(0, s.watched - 1); paint(true); });
    plus.addEventListener('click', () => { s.watched = s.watched + 1; paint(true); });
    ctrl.append(minus, watched, sep, total, plus);
    const covAct = document.createElement('div'); covAct.className = 'season-cover-actions';
    const find = document.createElement('button'); find.type = 'button'; find.className = 'btn btn-quiet'; find.textContent = t('ent.findcover');
    find.addEventListener('click', () => {
      seasonPick = s.id;
      if ($('seasonSearchInput')) $('seasonSearchInput').value = s.title;
      clearOnlineSearch('seasons'); searchOnlineAnime('seasons');
      $('seasonSearchInput')?.scrollIntoView({behavior:'auto', block:'center'});
    });
    covAct.append(find);
    if (s.cover) {
      const rmc = document.createElement('button'); rmc.type = 'button'; rmc.className = 'btn btn-quiet'; rmc.textContent = t('ent.removecover');
      rmc.addEventListener('click', () => { s.cover = ''; renderSeasons(); });
      covAct.append(rmc);
    }
    main.append(title, ctrl, bar, covAct);
    const rm = document.createElement('button'); rm.type = 'button'; rm.className = 'btn btn-quiet season-remove'; rm.textContent = '×'; rm.setAttribute('aria-label', t('season.remove'));
    rm.addEventListener('click', () => { draftSeasons.splice(idx, 1); renderSeasons(); });
    row.append(main, rm); list.append(row);
    paint(false);
  });
  updateSeasonSummary();
}
function updateSeasonSummary() {
  const el = $('seasonSummary'); if (!el) return;
  const p = seasonProgress({seasons: draftSeasons});
  el.textContent = p.count ? seasonsText(p) : t('seasons.none');
}
$('addSeasonBtn')?.addEventListener('click', () => {
  if (draftSeasons.length >= 60) { showToast(t('season.limit')); return; }
  draftSeasons.push({id: makeId(), title: t('season.n',{n:draftSeasons.length + 1}), cover: '', episodes: 0, watched: 0});
  renderSeasons();
});
$('entryBackBtn')?.addEventListener('click', () => { if (entryMode === 'edit') leaveEdit(); else closeLibraryEditor(); });
$('seasonSearchBtn')?.addEventListener('click', () => { seasonPick = null; clearOnlineSearch('seasons'); searchOnlineAnime('seasons'); });
$('seasonSearchInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('seasonSearchBtn')?.click(); } });
async function addSeasonFromItem(title, cover, episodes, btn) {
  if (draftSeasons.length >= 60) { showToast(t('season.limit')); return; }
  if (draftSeasons.some(x => looseKey(x.title) === looseKey(title))) { showToast(t('already.added')); return; }
  btn.disabled = true; btn.textContent = t('adding');
  let thumb = cover ? await coverToData(cover, 160, 240, 0.7) : '', linked = false;
  if (cover && !thumb) { thumb = cover; linked = true; }
  draftSeasons.push(clampSeason({id: makeId(), title, cover: thumb, episodes, watched: 0}, draftSeasons.length));
  renderSeasons(); btn.textContent = t('added');
  if (linked) showToast(t('season.linked'));
}
$('seasonCoverInput')?.addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file || !seasonCoverTarget) return;
  try {
    const data = await resizeCover(file, 160, 240, 0.7);
    const tgt = draftSeasons.find(x => x.id === seasonCoverTarget);
    if (tgt) { tgt.cover = data; renderSeasons(); showToast(t('cover.set')); }
  } catch (err) { alert(err.message); }
});
async function useSeasonCover(cover, episodes, btn) {
  const target = draftSeasons.find(x => x.id === seasonPick);
  if (!target) { showToast(t('season.nf')); return; }
  if (!cover) { showToast(t('nocover')); return; }
  btn.disabled = true; btn.textContent = t('saving');
  const copy = await coverToData(cover, 160, 240, 0.7);
  target.cover = copy || cover;
  if (!target.episodes && episodes) target.episodes = episodes;
  Object.assign(target, clampSeason(target, 0));
  seasonPick = null; clearOnlineSearch('seasons'); renderSeasons();
  showToast(copy ? t('cover.set') : t('cover.link'));
}
function renderSeasonResults(box, ranked) {
  ranked.slice(0, 12).sort((a, b) => (Number(a.item.year) || 9999) - (Number(b.item.year) || 9999)).forEach(({item, title}) => {
    const cover = item.images?.webp?.image_url || item.images?.jpg?.image_url || '';
    const eps = Math.floor(Number(item.episodes)) || 0;
    const card = document.createElement('div'); card.className = 'library-result';
    if (cover) { const im = document.createElement('img'); im.src = cover; im.alt = ''; im.loading = 'lazy'; card.append(im); }
    const strong = document.createElement('strong'); strong.textContent = title;
    const small = document.createElement('small'); small.textContent = [item.type, item.year, eps ? `${eps} ${t('ep')}` : '', isAdultItem(item) ? '18+' : ''].filter(Boolean).join(' · ') || t('catalog');
    const add = document.createElement('button'); add.type = 'button'; add.className = 'btn btn-primary'; add.textContent = seasonPick ? t('use.cover') : t('add');
    add.addEventListener('click', () => seasonPick ? useSeasonCover(cover, eps, add) : addSeasonFromItem(title, cover, eps, add));
    card.append(strong, small, add); box.append(card);
  });
}
async function fetchCoverBlob(url) {
  const tries = [url, `https://images.weserv.nl/?url=${encodeURIComponent(url)}&w=600&output=jpg`];
  for (const u of tries) {
    try {
      const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 12000);
      const response = await fetch(u, {mode:'cors', signal: controller.signal}); clearTimeout(timer);
      if (response.ok) { const blob = await response.blob(); if (blob.size > 0 && (!blob.type || /^image\//.test(blob.type))) return blob; }
    } catch (_) {}
  }
  return null;
}
async function coverToData(url, maxW, maxH, quality) {
  const blob = await fetchCoverBlob(url); if (!blob) return '';
  try { return await resizeCover(new File([blob], 'cover.jpg', {type: blob.type || 'image/jpeg'}), maxW, maxH, quality); } catch (_) { return ''; }
}
function resizeCover(file, maxW = 600, maxH = 900, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) { reject(new Error(t('err.img'))); return; }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(t('err.read')));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error(t('err.unread')));
      img.onload = () => {
        const scale = Math.min(1, maxW/img.width, maxH/img.height);
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
$('newLibraryBtn')?.addEventListener('click', () => openLibraryEditor());
$('cancelLibraryEditBtn')?.addEventListener('click', () => leaveEdit());
$('removeLibraryCoverBtn')?.addEventListener('click', () => { draftCoverData = ''; renderCoverPreview(); });
$('libraryCoverInput')?.addEventListener('change', async e => {
  const file = e.target.files[0]; if (!file) return;
  try { draftCoverData = await resizeCover(file); renderCoverPreview(); showToast(t('cover.up')); }
  catch (err) { alert(err.message); }
  e.target.value = '';
});
$('saveLibraryEntryBtn')?.addEventListener('click', async () => {
  const title = ($('libraryTitleInput')?.value || '').trim();
  if (!title) { alert(t('enter.title')); $('libraryTitleInput')?.focus(); return; }
  const old = editingLibraryId ? libraryEntries.find(x => x.id === editingLibraryId) : null;
  const clash = libraryEntries.find(x => (!old || x.id !== old.id) && looseKey(x.title) === looseKey(title));
  if (clash) { alert(t('entry.dup',{title:clash.title})); return; }
  const entry = sanitizeEntry({id: old ? old.id : makeId(), title, review: ($('libraryReviewInput')?.value || '').trim(), notes: ($('libraryNotesInput')?.value || '').trim(), cover: draftCoverData, status: $('libraryStatusInput')?.value || '', rating: Number($('libraryRatingInput')?.value) || 0, updatedAt: new Date().toISOString(), seasons: draftSeasons, genres: draftGenres, synopsis: draftSynopsis, anilistId: draftAnilistId});
  const btn = $('saveLibraryEntryBtn'); if (btn) btn.disabled = true;
  const previous = libraryEntries;
  libraryEntries = old ? libraryEntries.map(x => x.id === old.id ? entry : x) : [entry, ...libraryEntries];
  const ok = await saveLibrary(); if (btn) btn.disabled = false;
  if (!ok) { libraryEntries = previous; return; }
  bumpChanges(); renderLibrary(); render(); updateBackupBanner(); openEntryView(entry);
  showToast(old ? t('entry.updated') : t('entry.created'));
});

$('deleteLibraryEntryBtn')?.addEventListener('click', async () => {
  const old = editingLibraryId ? libraryEntries.find(x => x.id === editingLibraryId) : null;
  if (!old) return;
  if (!confirm(t('confirm.delentry',{title:old.title}))) return;
  const previous = libraryEntries;
  libraryEntries = libraryEntries.filter(x => x.id !== old.id);
  if (!(await saveLibrary())) { libraryEntries = previous; return; }
  editingLibraryId = null;
  bumpChanges(); closeLibraryEditor();
  renderLibrary(); render(); updateBackupBanner();
  if (currentSection === 'profile') renderStats();
  showToast(t('entry.deleted'));
});
$('clearLibraryBtn')?.addEventListener('click', async () => {
  if (!libraryEntries.length) { showToast(t('empty.already')); return; }
  if (!confirm(t('confirm.clearlib',{n:libraryEntries.length}))) return;
  const previous = libraryEntries;
  libraryEntries = [];
  if (!(await saveLibrary())) { libraryEntries = previous; return; }
  bumpChanges(); renderLibrary(); render(); updateBackupBanner();
  if (currentSection === 'profile') renderStats();
  showToast(t('lib.cleared'));
});

/* ============ ONLINE SEARCH ============ */
function canRequestOnline() {
  const now = Date.now(); onlineRequestTimes = onlineRequestTimes.filter(t => now - t < 60000);
  if (onlineRequestInFlight) return {busy:true, text:t('net.busy')};
  if (now < onlineNextAllowedAt) { const s = Math.ceil((onlineNextAllowedAt - now)/1000); return {wait:s, text:t('net.wait',{n:s})}; }
  if (now - onlineLastRequestAt < 600) { const s = Math.ceil((600 - (now - onlineLastRequestAt))/100)/10; return {wait:s, text:t('net.wait',{n:s})}; }
  if (onlineRequestTimes.length >= 90) return {text:t('net.limit')};
  return null;
}
function clearOnlineSearch(context) {
  const ranking = context==='ranking', renameMode = context==='rename', editorMode = context==='libraryEditor', seasonsMode = context==='seasons';
  const state = onlineSearchState[context]; if (!state) return; state.version++; state.query = '';
  const box = $(ranking?'addOnlineResults':renameMode?'renameOnlineResults':editorMode?'libraryCoverResults':seasonsMode?'seasonResults':'onlineResults');
  const status = $(ranking?'addOnlineSearchStatus':renameMode?'renameOnlineSearchStatus':editorMode?'libraryCoverSearchStatus':seasonsMode?'seasonSearchStatus':'onlineSearchStatus');
  if (box) box.innerHTML = ''; if (status) status.textContent = '';
}
function preferredAnimeTitle(item) {
  const titles = Array.isArray(item.titles) ? item.titles : [];
  const pick = (...values) => values.find(v => typeof v === 'string' && v.trim())?.trim() || '';
  const english = pick(item.title_english, item.titleEnglish, ...titles.filter(x => x && /english/i.test(String(x.type||x.language||''))).map(x => x.title||x.name));
  if (english) return english;
  const italian = pick(item.title_italian, item.title_it, item.titleItalian, ...titles.filter(x => x && /italian|italiano/i.test(String(x.type||x.language||''))).map(x => x.title||x.name));
  if (italian) return italian;
  return pick(item.title, item.title_romaji, item.title_japanese, item.titleJapanese);
}
function fuzzyScore(query, title) {
  const a = normalize(query).replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
  const b = normalize(title).replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (b.includes(a)) return .94 - (b.length - a.length)/Math.max(100,b.length)*.1;
  const lev = (x,y) => {
    const prev = Array.from({length:y.length+1},(_,i) => i);
    for (let i = 1; i <= x.length; i++) {
      let cur = [i];
      for (let j = 1; j <= y.length; j++) cur[j] = Math.min(cur[j-1]+1, prev[j]+1, prev[j-1] + (x[i-1] === y[j-1] ? 0 : 1));
      for (let j = 0; j < cur.length; j++) prev[j] = cur[j];
    }
    return prev[y.length];
  };
  const distance = lev(a,b), levScore = 1 - distance/Math.max(a.length,b.length);
  const tokens = a.split(' ');
  const tokenScore = tokens.reduce((sum,t) => sum + (b.includes(t)?1:Math.max(0,1-lev(t,b.slice(0,Math.max(t.length+4,Math.min(b.length,t.length+4))))/Math.max(1,t.length))),0)/tokens.length;
  return Math.max(0, levScore*.65 + tokenScore*.35);
}
const FORMAT_LABELS = {TV:'TV', TV_SHORT:'TV short', MOVIE:'Movie', SPECIAL:'Special', OVA:'OVA', ONA:'ONA', MUSIC:'Music'};
async function fetchAniList(q) {
  const variables = {q};
  if (uiPrefs.adultEnabled !== true) variables.adult = false;
  const response = await fetch(ANILIST_URL, {method:'POST', headers:{'Content-Type':'application/json', 'Accept':'application/json'}, body: JSON.stringify({query: ANILIST_QUERY, variables}), cache:'no-store'});
  if (response.status === 429) { const e = new Error('Limit reached.'); e.retry = Math.max(1, Number(response.headers.get('Retry-After')) || 60); throw e; }
  if (!response.ok) throw new Error(`AniList error ${response.status}.`);
  const payload = await response.json();
  const media = payload && payload.data && payload.data.Page && payload.data.Page.media;
  if (!Array.isArray(media)) throw new Error('AniList: unexpected reply.');
  return media.map(m => ({
    title: (m.title && (m.title.romaji || m.title.english)) || '',
    title_english: (m.title && m.title.english) || '',
    type: FORMAT_LABELS[m.format] || m.format || '',
    year: m.seasonYear || null,
    episodes: m.episodes || null,
    genres: Array.isArray(m.genres) ? m.genres.map(name => ({name})) : [],
    adult: m.isAdult === true,
    images: {jpg: {image_url: (m.coverImage && m.coverImage.large) || ''}}
  }));
}
async function fetchTenrai(q) {
  const url = `${TENRAI_BASE}/anime?q=${encodeURIComponent(q)}&limit=20${uiPrefs.adultEnabled === true ? '' : '&sfw'}`;
  const response = await fetch(url, {method:'GET', headers:{'Accept':'application/json'}, cache:'no-store'});
  if (response.status === 429) { const e = new Error('Limit reached.'); e.retry = Math.max(1, Number(response.headers.get('Retry-After')) || 60); throw e; }
  if (!response.ok) throw new Error(`Error ${response.status}.`);
  const payload = await response.json();
  return Array.isArray(payload.data) ? payload.data : [];
}
async function fetchCatalog(q) {
  try { return {data: await fetchAniList(q), source: 'AniList'}; }
  catch (err) {
    if (err.retry) throw err;
    try { return {data: await fetchTenrai(q), source: 'Tenrai (backup)'}; }
    catch (err2) { if (err2.retry) throw err2; throw err; }
  }
}
async function searchOnlineAnime(context='library', attempt=0) {
  const ranking = context==='ranking', renameMode = context==='rename', editorMode = context==='libraryEditor', seasonsMode = context==='seasons';
  const input = $(ranking?'titleInput':renameMode?'renameInput':editorMode?'libraryTitleInput':seasonsMode?'seasonSearchInput':'libraryFilter');
  const status = $(ranking?'addOnlineSearchStatus':renameMode?'renameOnlineSearchStatus':editorMode?'libraryCoverSearchStatus':seasonsMode?'seasonSearchStatus':'onlineSearchStatus');
  const resultsBox = $(ranking?'addOnlineResults':renameMode?'renameOnlineResults':editorMode?'libraryCoverResults':seasonsMode?'seasonResults':'onlineResults');
  if (!input || !status || !resultsBox) return;
  const q = input.value.trim(); if (!q) { clearOnlineSearch(context); return; }
  if (uiPrefs.onlineEnabled === false) { status.textContent = t('online.disabled'); return; }
  const blocked = canRequestOnline();
  if (blocked) {
    if (attempt < 5 && (blocked.busy || blocked.wait <= 3)) {
      status.textContent = t('searching');
      setTimeout(() => { if (input.value.trim() === q && onlineSearchState[context].query !== '__done__') searchOnlineAnime(context, attempt + 1); }, 800);
      return;
    }
    status.textContent = blocked.text; return;
  }
  const state = onlineSearchState[context], requestVersion = ++state.version; state.query = q;
  const isCurrent = () => state.version === requestVersion && input.value.trim() === q;
  const key = `v2|${uiPrefs.adultEnabled === true ? '18|' : ''}${normalize(q)}`, cached = onlineSearchCache[key];
  if (cached && cached.savedAt && Date.now() - cached.savedAt < 7*24*60*60*1000) {
    if (isCurrent()) { renderOnlineResults(cached.data||[], true, context, q); status.textContent = t('net.cache'); }
    return;
  }
  onlineRequestInFlight = true; updateOnlineSettings(); status.textContent = t('searching'); resultsBox.innerHTML = '';
  try {
    onlineRequestTimes.push(Date.now()); onlineLastRequestAt = Date.now();
    const {data, source} = await fetchCatalog(q);
    onlineSearchCache[key] = {savedAt: Date.now(), data};
    const keys = Object.keys(onlineSearchCache);
    if (keys.length > 50) { keys.sort((a,b) => (onlineSearchCache[a].savedAt||0) - (onlineSearchCache[b].savedAt||0)); keys.slice(0, keys.length - 50).forEach(k => delete onlineSearchCache[k]); }
    persistSearchCache();
    if (isCurrent()) { renderOnlineResults(data, false, context, q); status.textContent = data.length ? t('net.results',{n:Math.min(data.length, seasonsMode ? 20 : 10), src:source}) : t('net.none'); }
  } catch (err) {
    if (err.retry) { onlineNextAllowedAt = Date.now() + err.retry * 1000; if (isCurrent()) status.textContent = t('net.limitwait',{n:err.retry}); }
    else if (isCurrent()) status.textContent = t('net.unavail',{msg:err.message||t('net.network')});
  } finally { onlineRequestInFlight = false; updateOnlineSettings(); }
}
function renderOnlineResults(results, fromCache, context='library', query='') {
  const ranking = context==='ranking', renameMode = context==='rename', editorMode = context==='libraryEditor', seasonsMode = context==='seasons';
  const box = $(ranking?'addOnlineResults':renameMode?'renameOnlineResults':editorMode?'libraryCoverResults':seasonsMode?'seasonResults':'onlineResults');
  if (!box) return;
  box.innerHTML = '';
  const ranked = results.map(item => ({item, title: preferredAnimeTitle(item)})).filter(x => x.title).map(x => ({...x, score: fuzzyScore(query, x.title)})).sort((a,b) => b.score - a.score).slice(0, seasonsMode ? 20 : 10);
  if (seasonsMode) { renderSeasonResults(box, ranked); return; }
  ranked.forEach(({item, title}) => {
    const cover = item.images?.webp?.image_url || item.images?.jpg?.image_url || '';
    const row = document.createElement('div'); row.className = 'library-result';
    if (cover) { const img = document.createElement('img'); img.src = cover; img.alt = ''; img.loading = 'lazy'; row.append(img); }
    const main = document.createElement('div'); main.className = 'library-result-main';
    const strong = document.createElement('strong'); strong.textContent = title; main.append(strong);
    const detail = document.createElement('small'); detail.textContent = [item.type, item.year, isAdultItem(item) ? '18+' : ''].filter(Boolean).join(' · ') || t(fromCache?'cache':'catalog');
    main.append(detail); row.append(main);
    const use = document.createElement('button'); use.type = 'button'; use.className = 'btn btn-primary'; use.textContent = t('use');
    use.addEventListener('click', async () => {
      if (ranking) { if ($('titleInput')) $('titleInput').value = title; updateDuplicateWarning(); if ($('addOnlineSearchStatus')) $('addOnlineSearchStatus').textContent = t('selected',{title}); if ($('addOnlineResults')) $('addOnlineResults').innerHTML = ''; return; }
      if (renameMode) { if ($('renameInput')) $('renameInput').value = title; updateRenameState(); if ($('renameOnlineSearchStatus')) $('renameOnlineSearchStatus').textContent = t('selected',{title}); if ($('renameOnlineResults')) $('renameOnlineResults').innerHTML = ''; return; }
      if (editorMode) {
        if ($('libraryTitleInput')) $('libraryTitleInput').value = title;
        draftCoverData = cover || '';
        addGenres(itemGenres(item));
        renderCoverPreview(); if ($('libraryCoverResults')) $('libraryCoverResults').innerHTML = '';
        if (cover) {
          const copy = await coverToData(cover, 600, 900, 0.78);
          if (copy) { draftCoverData = copy; renderCoverPreview(); }
        }
        if ($('libraryCoverSearchStatus')) $('libraryCoverSearchStatus').textContent = t('selected',{title});
        return;
      }
    });
    row.append(use); box.append(row);
  });
}
$('libraryFilter')?.addEventListener('input', () => renderLibrary());
$('libraryStatusFilter')?.addEventListener('change', () => renderLibrary());
$('librarySort')?.addEventListener('change', () => renderLibrary());
$('libraryGenreFilter')?.addEventListener('change', () => renderLibrary());
$('titleInput')?.addEventListener('input', e => {
  clearOnlineSearch('ranking');
  if (!bulkAddMode && e.target.value.trim()) { clearTimeout(window.__rankSearchTimer); window.__rankSearchTimer = setTimeout(() => searchOnlineAnime('ranking'), 300); }
});
$('titleInput')?.addEventListener('keydown', e => { if (e.key==='Enter' && !e.ctrlKey && !bulkAddMode) { e.preventDefault(); $('confirmAdd')?.click(); } });
$('renameInput')?.addEventListener('input', e => {
  clearOnlineSearch('rename'); updateRenameState();
  if (e.target.value.trim()) { clearTimeout(window.__renameSearchTimer); window.__renameSearchTimer = setTimeout(() => searchOnlineAnime('rename'), 300); }
});
$('libraryTitleInput')?.addEventListener('input', e => {
  clearOnlineSearch('libraryEditor');
  if (e.target.value.trim()) { clearTimeout(window.__editorSearchTimer); window.__editorSearchTimer = setTimeout(() => searchOnlineAnime('libraryEditor'), 300); }
});
$('searchInput')?.addEventListener('input', () => {
  render();
  if (!normalize(($('searchInput')?.value) || '')) return;
  document.querySelector('.tier.is-search-match')?.scrollIntoView({behavior:'auto', block:'center'});
});

/* ============ COLOR TOGGLE ============ */
function updateColorToggle() {
  const on = !!uiPrefs.colorMode;
  const btn = $('tierColorsBtn'); if (!btn) return;
  btn.setAttribute('aria-pressed', String(on));
  btn.title = on ? t('tb.colors.off') : t('tb.colors.on');
}
$('tierColorsBtn')?.addEventListener('click', () => {
  uiPrefs.colorMode = !uiPrefs.colorMode;
  savePrefs(); updateColorToggle(); render();
  showToast(uiPrefs.colorMode ? t('toast.coloron') : t('toast.coloroff'));
});

/* ============ NAVIGATION ============ */
function highlightNav(name) {
  document.querySelectorAll('[data-section]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.section === name);
  });
}
const SECTION_IDS = {home:'homeSection', library:'librarySection', discover:'discoverSection', calendar:'calendarSection', profile:'profileSection', settings:'settingsSection', entry:'entrySection'};
function updateHero() {
  const sec = currentSection;
  if ($('pageTitle')) $('pageTitle').textContent = t('page.' + sec);
  if ($('pageSubtitle')) $('pageSubtitle').textContent = t('sub.' + sec);
  $('heroStats')?.classList.toggle('hidden', !['home', 'library'].includes(sec));
  const lib = sec === 'library';
  if ($('totalCount')) $('totalCount').textContent = lib ? libraryEntries.length : allTitles().length;
  if ($('tierCount')) $('tierCount').textContent = lib ? libraryEntries.filter(e => e.status && e.status !== 'todo').length : tiers.length;
  if ($('metaTotalLabel')) $('metaTotalLabel').textContent = t(lib ? 'stat.entries' : 'stat.anime');
  if ($('metaTierLabel')) $('metaTierLabel').textContent = t(lib ? 'stat.active' : 'stat.tiers');
}
function showSection(name) {
  if (!SECTION_IDS[name]) return;
  currentSection = name;
  Object.entries(SECTION_IDS).forEach(([k,id]) => $(id)?.classList.toggle('hidden', k !== name));
  $('jumpFab')?.classList.toggle('hidden', name !== 'home');
  updateHero();
  if (name === 'home') render();
  if (name === 'library') renderLibrary();
  if (name === 'discover') openDiscover();
  if (name === 'calendar') openCalendar();
  if (name === 'profile') renderStats();
  if (name === 'settings') { setSettingsView(null); renderColorSettings(); renderTitles(); renderHistory(); renderPromptNotesPreview(); updateStorageInfo(); fillPromptInput(); updateLangSelect(); }
  highlightNav(name === 'entry' ? 'library' : name === 'settings' ? 'profile' : name);
  window.scrollTo({top: 0, behavior: 'auto'});
}
$('openSettingsBtn')?.addEventListener('click', () => showSection('settings'));
$('settingsBackBtn')?.addEventListener('click', () => { if (settingsView) setSettingsView(null); else showSection('profile'); });
document.querySelectorAll('[data-section]').forEach(btn => {
  btn.addEventListener('click', () => showSection(btn.dataset.section));
});
const SET_ICONS = {
  lang:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  theme:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  colors:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
  prompt:'<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
  titles:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
  hist:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  country:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  online:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  backup:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  maint:'<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m5 0V4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2"/>',
  tutorial:'<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
  how:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  shortcuts:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'
};
const SET_CATS = [
  {key:'set.look', items:['lang','theme','colors']},
  {key:'set.tools2', items:['prompt','titles','hist']},
  {key:'set.catalog', items:['country','online']},
  {key:'set.data', items:['backup','maint']},
  {key:'set.about', items:['tutorial','how','shortcuts']}
];
const SET_TITLE = {lang:'lang.title', theme:'theme.title', colors:'colors.title', prompt:'prompt.title', titles:'titles.title', hist:'hist.title', country:'country.title', online:'online.title', backup:'backup.title', maint:'maint.title', tutorial:'tut.title', how:'how.title', shortcuts:'sc.title'};
const SET_WORDS = {lang:'language idioma lingua langue', theme:'dark light dark mode tema scuro chiaro', colors:'color colori tier fasce', prompt:'prompt text testo copy copia', titles:'titles list titoli elenco', hist:'history cronologia undo annulla', country:'time zone fuso orario paese country calendar', online:'online catalog catalogo anilist 18 adult adulti', backup:'backup export import esporta importa json notes note', maint:'clear delete reset svuota elimina cancella', tutorial:'tutorial tour guida', how:'how it works cascade cascata come funziona', shortcuts:'shortcuts scorciatoie keyboard tastiera'};
let settingsView = null;
function setSettingsView(id) {
  settingsView = id || null;
  const sec = $('settingsSection'); if (!sec) return;
  sec.classList.toggle('is-sub', !!settingsView);
  sec.querySelectorAll('.settings-card[data-sp]').forEach(c => c.classList.toggle('sp-active', c.dataset.sp === settingsView));
  sec.querySelectorAll('.settings-group').forEach(g => { g.open = true; g.classList.toggle('sp-on', !!(settingsView && g.querySelector('.settings-card[data-sp="' + settingsView + '"]'))); });
  renderSettingsHome(); window.scrollTo({top: 0, behavior: 'auto'});
}
function renderSettingsHome() {
  const home = $('settingsHome'), head = $('settingsHeading'); if (!home) return;
  if (head) { if (settingsView) { head.removeAttribute('data-i18n'); head.textContent = t(SET_TITLE[settingsView]); } else { head.setAttribute('data-i18n', 'settings.title'); head.textContent = t('settings.title'); } }
  const keep = $('settingsSearchInput') ? $('settingsSearchInput').value : '';
  home.innerHTML = '';
  const wrap = document.createElement('div'); wrap.className = 'search-row set-search';
  wrap.innerHTML = '<div class="search-wrap"><span class="search-icon">⌕</span><input id="settingsSearchInput" type="search" autocomplete="off"></div>';
  home.append(wrap);
  const inp = wrap.querySelector('input'); inp.placeholder = t('set.search.ph'); inp.setAttribute('aria-label', t('set.search.ph')); inp.value = keep;
  const holder = document.createElement('div'); home.append(holder);
  const paint = () => {
    const q = inp.value.trim().toLowerCase(); holder.innerHTML = ''; let shown = 0;
    SET_CATS.forEach(cat => {
      const rows = cat.items.filter(id => !q || (t(SET_TITLE[id]) + ' ' + t('sd.' + id) + ' ' + SET_WORDS[id]).toLowerCase().includes(q));
      if (!rows.length) return; shown += rows.length;
      const h = document.createElement('div'); h.className = 'set-cat'; h.textContent = t(cat.key); holder.append(h);
      const list = document.createElement('div'); list.className = 'set-list';
      rows.forEach(id => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'set-row';
        b.innerHTML = '<span class="set-ico" aria-hidden="true"><svg viewBox="0 0 24 24">' + SET_ICONS[id] + '</svg></span><span class="set-copy"><strong></strong><small></small></span><span class="set-chev" aria-hidden="true">›</span>';
        b.querySelector('strong').textContent = t(SET_TITLE[id]); b.querySelector('small').textContent = t('sd.' + id);
        b.addEventListener('click', () => setSettingsView(id)); list.append(b);
      });
      holder.append(list);
    });
    if (!shown) { const n = document.createElement('div'); n.className = 'set-none'; n.textContent = t('set.search.none'); holder.append(n); }
  };
  inp.addEventListener('input', paint); paint();
}
function openSettingsPane(name) {
  const map = {data:'backup', about:'tutorial', tools:'prompt', look:'lang', catalog:'country'};
  setSettingsView(map[name] || name);
}

/* ============ TOOLS DRAWER ============ */
function openDrawer() {
  $('toolsDrawer')?.classList.add('open');
  $('drawerBackdrop')?.classList.add('open');
  $('toolsDrawer')?.setAttribute('aria-hidden', 'false');
  $('moreBtn')?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  $('toolsDrawer')?.classList.remove('open');
  $('drawerBackdrop')?.classList.remove('open');
  $('toolsDrawer')?.setAttribute('aria-hidden', 'true');
  $('moreBtn')?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
$('toolbarSettingsBtn')?.addEventListener('click', () => showSection('settings'));
$('moreBtn')?.addEventListener('click', () => {
  if ($('toolsDrawer')?.classList.contains('open')) closeDrawer(); else openDrawer();
});
$('closeDrawer')?.addEventListener('click', closeDrawer);
$('drawerBackdrop')?.addEventListener('click', closeDrawer);
$('openPromptEditor')?.addEventListener('click', () => { closeDrawer(); showSection('settings'); openSettingsPane('prompt'); setTimeout(() => $('promptInput')?.focus(), 100); });
$('openTitlesList')?.addEventListener('click', () => { closeDrawer(); showSection('settings'); openSettingsPane('titles'); setTimeout(() => $('titlesText')?.scrollIntoView({behavior:'smooth', block:'center'}), 100); });
$('openHistory')?.addEventListener('click', () => { closeDrawer(); showSection('settings'); openSettingsPane('hist'); setTimeout(() => $('historyList')?.scrollIntoView({behavior:'smooth', block:'center'}), 100); });
$('openJump')?.addEventListener('click', () => { closeDrawer(); openJumpModal(); });

/* ============ SETTINGS ============ */
function renderColorSettings() {
  applyTheme();
  if ($('themeToggle')) $('themeToggle').checked = uiPrefs.theme === 'dark';
  const list = $('tierColorList'); if (!list) return; list.innerHTML = '';
  const max = Math.max(tiers.length, 1);
  for (let i = 0; i < max; i++) {
    const row = document.createElement('div'); row.className = 'tier-color-row';
    const label = document.createElement('label');
    label.textContent = `${tierLabel(i)}${i < tiers.length ? ` · ${tiers[i].length}` : ''}`;
    const palette = document.createElement('div'); palette.className = 'tier-palette';
    const selected = tierColor(i);
    TIER_PALETTE.forEach(swatch => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'tier-swatch';
      button.style.backgroundColor = swatch.value; button.title = swatch.name;
      button.setAttribute('aria-pressed', String(selected.toLowerCase() === swatch.value.toLowerCase()));
      if (selected.toLowerCase() === swatch.value.toLowerCase()) button.textContent = '✓';
      button.addEventListener('click', () => {
        uiPrefs.tierColors[i] = swatch.value; savePrefs(); renderColorSettings(); render();
      });
      palette.append(button);
    });
    row.append(label, palette); list.append(row);
  }
}
$('themeToggle')?.addEventListener('change', () => {
  uiPrefs.theme = $('themeToggle').checked ? 'dark' : 'light';
  savePrefs(); applyTheme();
});
$('onlineEnabledToggle')?.addEventListener('change', () => { uiPrefs.onlineEnabled = $('onlineEnabledToggle').checked; savePrefs(); updateOnlineSettings(); });
$('adultToggle')?.addEventListener('change', () => {
  const want = $('adultToggle').checked;
  if (want && !confirm(t('confirm.adult'))) { $('adultToggle').checked = false; return; }
  uiPrefs.adultEnabled = want; savePrefs(); updateOnlineSettings();
  showToast(t(want ? 'toast.adulton' : 'toast.adultoff'));
});
function updateOnlineSettings() {
  if ($('adultToggle')) $('adultToggle').checked = uiPrefs.adultEnabled === true;
  if ($('onlineEnabledToggle')) $('onlineEnabledToggle').checked = uiPrefs.onlineEnabled !== false;
  if ($('onlineSettingStatus')) $('onlineSettingStatus').textContent = t(uiPrefs.onlineEnabled === false ? 'online.off' : 'online.on');
  ['onlineSearchStatus','addOnlineSearchStatus','libraryCoverSearchStatus'].forEach(id => $(id)?.setAttribute('aria-busy', String(onlineRequestInFlight)));
  if ($('renameOnlineSearchBtn')) $('renameOnlineSearchBtn').disabled = uiPrefs.onlineEnabled === false || onlineRequestInFlight;
}

/* ============ BACKUP ============ */
function buildPersonalNotesText() {
  const active = libraryEntries.filter(e => e.status && e.status !== 'todo');
  if (!active.length) return '';
  const lines = [t('exp.notes')];
  active.forEach(e => {
    lines.push(`- ${e.title}`);
    lines.push(`  ${t('exp.status')}: ${statusLabel(e.status)}`);
    if (e.rating) lines.push(`  ${t('exp.rating')}: ${e.rating}/10`);
    if (e.notes && e.notes.trim()) lines.push(`  ${t('exp.pnotes')}: ${e.notes.trim()}`);
  });
  return lines.join('\n');
}
function buildExportText() {
  const lines = [t('exp.intro1'), t('exp.intro2'), ''];
  tiers.forEach((titles, i) => {
    if (!titles.length) return;
    lines.push(`${tierLabel(i)}:`);
    titles.forEach(t => lines.push(`- ${t}`));
    lines.push('');
  });
  const notes = buildPersonalNotesText();
  if (notes) { lines.push(notes, ''); }
  lines.push(effectivePrompt());
  return lines.join('\n').trim();
}
async function copyPromptToClipboard() {
  const text = buildExportText();
  try { await navigator.clipboard.writeText(text); showToast(t('prompt.copied')); }
  catch (_) {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.append(ta); ta.select();
    try { document.execCommand('copy'); showToast(t('copied')); } catch (__) { showToast(t('copy.fail')); }
    ta.remove();
  }
}
$('copyPromptBtn')?.addEventListener('click', copyPromptToClipboard);
function downloadBackup(includePrivateNotes = false) {
  const safeLibrary = libraryEntries.map(entry => {
    const copy = {id:entry.id, title:entry.title, review:entry.review, cover:entry.cover||'', status:entry.status||'', rating:entry.rating||0, updatedAt:entry.updatedAt||'', seasons:entry.seasons||[], genres:entry.genres||[], synopsis:entry.synopsis||'', anilistId:entry.anilistId||0};
    if (includePrivateNotes) copy.notes = entry.notes||'';
    return copy;
  });
  const text = JSON.stringify({version:5, tiers, order, promptEnd, uiPrefs: clone(uiPrefs), library: safeLibrary, notesIncluded: includePrivateNotes, exportedAt: new Date().toISOString()}, null, 2);
  const blob = new Blob([text], {type:'application/json'});
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = `anime-ranking-backup-${new Date().toISOString().slice(0,10)}.json`;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t(includePrivateNotes ? 'bk.done.notes' : 'bk.done', {n:libraryEntries.length, m:libraryEntries.reduce((n, e) => n + (e.seasons || []).length, 0)}));
  markBackupDone();
}
$('downloadBtn')?.addEventListener('click', () => { downloadBackup($('includePrivateNotesToggle')?.checked || false); });
$('uploadBtn')?.addEventListener('click', () => $('fileInput')?.click());
$('fileInput')?.addEventListener('change', async e => {
  const file = e.target.files[0]; if (!file) return;
  try {
    const raw = JSON.parse(await file.text());
    const data = Array.isArray(raw) ? {tiers:raw} : raw;
    const loaded = cleanTiers(data.tiers);
    if (loaded.some(t => t.length > TIER_LIMIT)) throw new Error(t('imp.tier5'));
    const seen = new Set();
    for (const ti of loaded.flat()) { const k = normalize(ti); if (seen.has(k)) throw new Error(t('imp.dups')); seen.add(k); }
    let loadedLibrary = libraryEntries;
    if (Array.isArray(data.library)) {
      const existingById = new Map(libraryEntries.map(x => [x.id, x]));
      loadedLibrary = data.library.filter(x => x && typeof x.title === 'string').map(x => {
        const local = existingById.get(typeof x.id==='string'?x.id:'');
        const notes = typeof x.notes==='string' ? x.notes : (data.notesIncluded === false && local ? local.notes : '');
        const entry = sanitizeEntry(x, notes);
        if (local && !Array.isArray(x.seasons) && (local.seasons || []).length) entry.seasons = local.seasons;
        if (local && !Array.isArray(x.genres) && (local.genres || []).length) entry.genres = local.genres;
        if (local && typeof x.synopsis !== 'string' && local.synopsis) { entry.synopsis = local.synopsis; entry.anilistId = local.anilistId || 0; }
        return entry;
      });
    }
    if (confirm(t('imp.confirm',{n:loaded.flat().length, extra: Array.isArray(data.library) ? t('imp.extra',{e:loadedLibrary.length, s:loadedLibrary.reduce((n, x) => n + (x.seasons || []).length, 0)}) : ''}))) {
      snapshot(t('snap.import')); tiers = loaded; order = Array.isArray(data.order) ? data.order.filter(x => typeof x === 'string') : [];
      if (typeof data.promptEnd === 'string' && data.promptEnd.trim()) { promptEnd = migratePrompt(data.promptEnd.trim()); try { localStorage.setItem(PROMPT_KEY, promptEnd); } catch (_) {} }
      if (data.uiPrefs && typeof data.uiPrefs === 'object') {
        uiPrefs = {...uiPrefs, ...data.uiPrefs, tierColors: migrateTierColors(data.uiPrefs.tierColors), collapsedTiers: Array.isArray(data.uiPrefs.collapsedTiers) ? data.uiPrefs.collapsedTiers.filter(Number.isInteger) : []};
        if (typeof uiPrefs.calendarZone !== 'string') uiPrefs.calendarZone = 'device';
        if (uiPrefs.calendarZone !== 'device') { try { new Intl.DateTimeFormat('en',{timeZone:uiPrefs.calendarZone}); } catch (_) { uiPrefs.calendarZone = 'device'; } }
        uiPrefs.profileName = typeof uiPrefs.profileName === 'string' ? uiPrefs.profileName.slice(0,40) : '';
        uiPrefs.profileAvatar = typeof uiPrefs.profileAvatar === 'string' && uiPrefs.profileAvatar.length < 1500000 ? uiPrefs.profileAvatar : '';
        savePrefs();
      }
      libraryEntries = loadedLibrary;
      if (!(await saveLibrary())) throw new Error(t('lib.notsaved'));
      if (!LANGS.includes(uiPrefs.lang)) uiPrefs.lang = 'en';
      savePrefs(); setLang(uiPrefs.lang, true); commit(t('bk.loaded')); renderLibrary(); renderColorSettings(); updateOnlineSettings(); updateColorToggle();
    }
  } catch (err) { alert(t('imp.err',{msg:err.message || t('imp.invalid')})); }
  e.target.value = '';
});
document.querySelectorAll('.overlay').forEach(overlay => {
  overlay.addEventListener('click', e => { if (e.target === overlay && overlay.id !== 'cascadeOverlay') closeOverlay(overlay.id); });
});
document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && !document.querySelector('.overlay.open') && currentSection === 'home') {
    e.preventDefault(); $('searchInput')?.focus();
  }
  if (e.key === 'Escape') {
    if (drag) cancelDrag();
    ['addOverlay','renameOverlay','jumpOverlay','summaryOverlay','tourOverlay','calendarSeasonOverlay','discoverOverlay','genreOverlay'].forEach(closeOverlay);
    closeDrawer();
    renaming = null;
  }
  if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey && $('addOverlay')?.classList.contains('open') && document.activeElement === $('titleInput')) $('confirmAdd')?.click();
  if (e.key === 'Enter' && $('renameOverlay')?.classList.contains('open') && document.activeElement === $('renameInput')) $('confirmRename')?.click();
});

/* ============ PROMPT / TITLES / HISTORY ============ */
function renderPromptNotesPreview() {
  const box = $('promptNotesPreview'); if (!box) return;
  box.innerHTML = '<strong>' + esc(t('prompt.p3')) + '</strong>';
  const text = buildPersonalNotesText();
  if (!text) { box.append(document.createTextNode(' — ' + t('prompt.p3.none'))); return; }
  box.append(document.createTextNode(' — ' + t('prompt.p3.auto') + ' '));
  const det = document.createElement('details'); det.style.display = 'inline';
  const sum = document.createElement('summary'); sum.textContent = t('show.preview'); sum.style.cssText = 'display:inline;cursor:pointer;text-decoration:underline;color:var(--focus)';
  const pre = document.createElement('pre'); pre.style.whiteSpace = 'pre-wrap'; pre.style.fontSize = '.74rem'; pre.style.margin = '6px 0 0'; pre.textContent = text;
  det.append(sum, pre); box.append(det);
}
$('resetPrompt')?.addEventListener('click', () => { if ($('promptInput')) $('promptInput').value = t('prompt.default'); });
$('savePrompt')?.addEventListener('click', () => {
  const v = ($('promptInput')?.value || '').trim(); promptEnd = (!v || isDefaultPrompt(v)) ? DEFAULT_PROMPT_END : v;
  try { localStorage.setItem(PROMPT_KEY, promptEnd); showToast(t('prompt.saved')); }
  catch (_) { showToast(t('session.only')); }
});
function titlesForMode() { return titlesMode === 'recent' ? order.slice().reverse() : tiers.flat(); }
function renderTitles() {
  syncOrder();
  const list = titlesForMode();
  if ($('titlesText')) $('titlesText').value = list.join('\n');
  $('modeRecent')?.classList.toggle('active', titlesMode === 'recent');
  $('modeTiers')?.classList.toggle('active', titlesMode === 'tiers');
  if ($('titlesMeta')) $('titlesMeta').textContent = t('titles.meta',{n:list.length, mode:t(titlesMode === 'recent' ? 'titles.latest' : 'titles.bytier.m')});
}
$('modeRecent')?.addEventListener('click', () => { titlesMode = 'recent'; renderTitles(); });
$('modeTiers')?.addEventListener('click', () => { titlesMode = 'tiers'; renderTitles(); });
$('copyTitles')?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('titlesText')?.value || ''); showToast(t('copied')); }
  catch (_) { $('titlesText')?.focus(); $('titlesText')?.select(); showToast(t('copy.manual')); }
});
function renderHistory() {
  const list = $('historyList'); if (!list) return; list.innerHTML = '';
  if (!history.length) { list.textContent = t('hist.none'); return; }
  history.slice().reverse().forEach((snap, reverseIdx) => {
    const idx = history.length - 1 - reverseIdx;
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'option-card';
    const title = document.createElement('span'); title.className = 'option-title';
    title.textContent = `${snap.label || t('hist.change')} · ${snap.at || ''}`;
    const detail = document.createElement('span'); detail.className = 'option-detail';
    detail.textContent = t('hist.detail',{n:snap.tiers.flat().length, m:snap.tiers.length});
    btn.append(title, detail);
    btn.addEventListener('click', () => {
      if (!confirm(t('confirm.restore'))) return;
      restoreSnapshot(snap); history = history.slice(0, idx);
      const saved = saveTiers(); render(); renderHistory(); renderStats();
      persistHistory();
      showStatus(saved ? t('restored') : t('warn.short'), !saved);
    });
    list.append(btn);
  });
}
function applyTheme() {
  const t = uiPrefs.theme === 'light' ? 'light' : uiPrefs.theme === 'dark' ? 'dark' : 'auto';
  if (t === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.dataset.theme = t;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) { const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(); if (bg) meta.setAttribute('content', bg); }
}

/* ============ STATS ============ */
function renderProfileIdentity() {
  const input = $('profileNameInput'), preview = $('profileAvatarPreview');
  if (input && document.activeElement !== input) input.value = uiPrefs.profileName || '';
  if (preview) { preview.innerHTML = ''; if (uiPrefs.profileAvatar) { const img = document.createElement('img'); img.src = uiPrefs.profileAvatar; img.alt = ''; preview.append(img); } else preview.textContent = '◉'; }
}
let profGroupOpen = {};
function renderStats() {
  renderProfileIdentity();
  const body = $('statsBody'); if (!body) return; body.innerHTML = '';
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
  const total = allTitles().length;
  const rated = libraryEntries.filter(x => x.rating);
  const avg = rated.length ? (rated.reduce((s,x) => s + x.rating, 0) / rated.length).toFixed(1) : '–';
  const tile = (value, label) => { const t = el('div','stat-tile'); t.append(el('strong','',String(value)), el('span','',label)); return t; };
  const group = (key, title) => { const d = document.createElement('details'); d.className = 'prof-group'; d.open = profGroupOpen[key] !== false; const sm = document.createElement('summary'); sm.textContent = title; d.append(sm); d.addEventListener('toggle', () => { profGroupOpen[key] = d.open; }); body.append(d); return d; };
  const gOv = group('ov', t('prof.g.overview')), gLib = group('lib', t('prof.g.library')), gLink = group('link', t('prof.g.links'));
  let curGroup = gOv;
  const grid = el('div','stat-grid');
  grid.append(tile(total,t('stat.anime')), tile(tiers.length,t('stat.tiers')), tile(libraryEntries.length,t('stat.entries')), tile(avg,t('stat.avg')));
  gOv.append(grid); curGroup = gLib;
  const card = (title, desc) => { const c = el('section','settings-card'); c.append(el('h3','',title)); if (desc) c.append(el('p','',desc)); curGroup.append(c); return c; };
  const bar = (label, value, max, color, valueText) => {
    const row = el('div','bar-row'); row.append(el('span','',label));
    const track = el('div','bar'), fill = el('span');
    fill.style.width = max ? `${Math.round(value/max*100)}%` : '0%';
    if (color) fill.style.background = color;
    track.append(fill); row.append(track, el('span','bar-value', valueText !== undefined ? valueText : String(value)));
    return row;
  };
  const byStatus = card(t('prof.bystatus'));
  if (!libraryEntries.length) byStatus.append(el('p','stat-note',t('prof.noentries')));
  else {
    const colors = {todo:'var(--focus)', watching:'var(--accent)', done:'var(--success)', dropped:'var(--danger)', none:'var(--muted)'};
    const counts = Object.keys(STATUSES).map(k => [statusLabel(k), libraryEntries.filter(x => x.status === k).length, colors[k]]);
    counts.push([t('st.none'), libraryEntries.filter(x => !x.status).length, colors.none]);
    counts.forEach(([label, value, color]) => byStatus.append(bar(label, value, libraryEntries.length, color)));
  }
  const byGenre = card(t('ent.genres'), t('prof.genres.d'));
  const scopeBtn = el('button', 'edit-chip', t(statsGenreScope === 'ranking' ? 'prof.scope.rank' : 'prof.scope.lib'));
  scopeBtn.type = 'button'; scopeBtn.style.marginBottom = '8px';
  scopeBtn.addEventListener('click', () => { statsGenreScope = statsGenreScope === 'ranking' ? 'library' : 'ranking'; renderStats(); });
  byGenre.append(scopeBtn);
  const rankedKeys = rankingMap();
  const genreCounts = new Map();
  libraryEntries.filter(x => statsGenreScope !== 'ranking' || rankedKeys.has(looseKey(x.title))).forEach(x => (x.genres || []).forEach(g => genreCounts.set(g, (genreCounts.get(g) || 0) + 1)));
  const genreList = [...genreCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'en', {sensitivity:'base'}));
  if (!genreList.length) byGenre.append(el('p', 'stat-note', t('prof.nogenres')));
  else genreList.slice(0, 20).forEach(([g, n]) => byGenre.append(bar(g, n, genreList[0][1], 'var(--focus)')));
  const byRating = card(t('prof.ratings'));
  if (!rated.length) byRating.append(el('p','stat-note',t('prof.noratings')));
  else {
    const steps = Array.from({length:19}, (_, i) => 10 - i / 2).map(v => [v, rated.filter(x => x.rating === v).length]).filter(([, n]) => n > 0);
    const maxCount = Math.max(...steps.map(([, n]) => n));
    steps.forEach(([v, n]) => byRating.append(bar(`${v}/10`, n, maxCount, 'var(--accent)')));
  }
  const rankMap = rankingMap(), libMap = libraryMap();
  const withoutCard = allTitles().filter(t => !libMap.has(looseKey(t)));
  const notRanked = libraryEntries.filter(x => !rankMap.has(looseKey(x.title)));
  curGroup = gLink;
  const links = card(t('prof.links'));
  if (!withoutCard.length && !notRanked.length) links.append(el('p','stat-note',t('prof.linked')));
  const linkRow = (text, label, fn) => { const row = el('div','link-row'); row.append(el('span','',text)); const b = el('button','btn btn-secondary btn-sm', label); b.type = 'button'; b.addEventListener('click', fn); row.append(b); links.append(row); };
  withoutCard.slice(0,8).forEach(ttl => linkRow(t('prof.noentry',{title:ttl}), t('create'), () => openLibraryFor(ttl)));
  notRanked.slice(0,8).forEach(x => linkRow(t('prof.notranked',{title:x.title}), t('add'), () => { showSection('home'); openAddDialog(x.title); }));
}

$('profileAvatarInput')?.addEventListener('change', async e => {
  const file = e.target.files && e.target.files[0]; e.target.value = ''; if (!file) return;
  try { uiPrefs.profileAvatar = await resizeCover(file, 256, 256, 0.78); renderProfileIdentity(); }
  catch (err) { alert(err.message); }
});
$('saveProfileIdentity')?.addEventListener('click', () => {
  uiPrefs.profileName = String($('profileNameInput')?.value || '').trim().slice(0,40);
  if (savePrefs()) { renderProfileIdentity(); showToast(t('prof.saved')); }
});

/* ============ TUTORIAL ============ */
const TOUR_KEY = 'anime-ranking-tour-seen';
const TOUR_STEPS = [
  {section:'home'}, {section:'home'}, {section:'home'}, {section:'home'}, {section:'home'},
  {section:'library'}, {section:'library'}, {section:'library'},
  {section:'discover', key:'d'}, {section:'calendar', key:8}, {section:'profile', key:9},
  {section:'settings', pane:'data', key:10}, {section:'settings', pane:'about', key:11}
];
let tourIndex = 0, tourOrigin = 'home';
function tourSeen() { try { return localStorage.getItem(TOUR_KEY) === '1'; } catch (_) { return true; } }
function markTourSeen() { try { localStorage.setItem(TOUR_KEY, '1'); } catch (_) {} }
function showTourStep(i) {
  tourIndex = Math.max(0, Math.min(TOUR_STEPS.length - 1, i));
  const st = TOUR_STEPS[tourIndex];
  closeDrawer();
  if (currentSection !== st.section) showSection(st.section);
  if (st.pane) openSettingsPane(st.pane);
  if (st.drawer) openDrawer();
  $('tourCount').textContent = `${tourIndex + 1} / ${TOUR_STEPS.length}`;
  $('tourTitle').textContent = t(`tour.${st.key || tourIndex}.t`); $('tourText').textContent = t(`tour.${st.key || tourIndex}.x`);
  $('tourBack').disabled = tourIndex === 0;
  $('tourNext').textContent = t(tourIndex === TOUR_STEPS.length - 1 ? 'tour.done' : 'tour.next');
}
function startTour() {
  tourOrigin = currentSection === 'entry' ? 'library' : currentSection;
  markTourSeen(); showTourStep(0); openOverlay('tourOverlay'); $('tourNext')?.focus();
}
function endTour() { closeDrawer(); closeOverlay('tourOverlay'); markTourSeen(); showSection(tourOrigin); }
$('helpBtn')?.addEventListener('click', startTour);
$('startTourBtn')?.addEventListener('click', startTour);
$('tourNext')?.addEventListener('click', () => { if (tourIndex >= TOUR_STEPS.length - 1) endTour(); else showTourStep(tourIndex + 1); });
$('tourBack')?.addEventListener('click', () => showTourStep(tourIndex - 1));
$('tourSkip')?.addEventListener('click', endTour);

/* ============ COLLAPSE / EXPAND ALL TIERS ============ */
function updateToggleTiers() {
  const btn = $('toggleTiersBtn'); if (!btn) return;
  const allCollapsed = tiers.length > 0 && tiers.every((_, i) => uiPrefs.collapsedTiers.includes(i));
  const label = $('toggleTiersLabel'); if (label) label.textContent = t(allCollapsed ? 'tb.expand' : 'tb.collapse');
  btn.title = t(allCollapsed ? 'tb.expand.t' : 'tb.collapse.t');
  btn.disabled = !tiers.length;
}
$('toggleTiersBtn')?.addEventListener('click', () => {
  const allCollapsed = tiers.length > 0 && tiers.every((_, i) => uiPrefs.collapsedTiers.includes(i));
  uiPrefs.collapsedTiers = allCollapsed ? [] : tiers.map((_, i) => i);
  savePrefs(); render();
});

/* ============ GO TO TIER ============ */
function scrollBehavior() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }
function jumpToTier(i) {
  closeOverlay('jumpOverlay');
  const el = document.querySelector(`.tier[data-drop="${i}"]`); if (!el) return;
  el.scrollIntoView({behavior: scrollBehavior(), block: 'center'});
  el.classList.remove('is-flash'); void el.offsetWidth; el.classList.add('is-flash');
  setTimeout(() => el.classList.remove('is-flash'), 1300);
}
function openJumpModal() {
  const grid = $('jumpGrid'); if (!grid) return; grid.innerHTML = '';
  if (!tiers.length) { grid.textContent = t('tiers.none'); }
  tiers.forEach((titles, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'jump-pill';
    b.textContent = tierLabel(i).replace('TOP ', '');
    const s = document.createElement('small'); s.textContent = `${titles.length}/${TIER_LIMIT}`; b.append(s);
    b.addEventListener('click', () => jumpToTier(i));
    grid.append(b);
  });
  openOverlay('jumpOverlay');
}
$('jumpFab')?.addEventListener('click', openJumpModal);
$('jumpTop')?.addEventListener('click', () => { closeOverlay('jumpOverlay'); window.scrollTo({top: 0, behavior: scrollBehavior()}); });
$('jumpBottom')?.addEventListener('click', () => { closeOverlay('jumpOverlay'); window.scrollTo({top: document.documentElement.scrollHeight, behavior: scrollBehavior()}); });
$('closeJump')?.addEventListener('click', () => closeOverlay('jumpOverlay'));

/* ============ CALENDAR ============ */
const CAL_KEY = 'anime-ranking-calendar-v1';
const CAL_TTL = 6 * 3600 * 1000;
const CAL_QUERY = 'query($from:Int,$to:Int,$page:Int){Page(page:$page,perPage:50){pageInfo{hasNextPage} airingSchedules(airingAt_greater:$from,airingAt_lesser:$to,sort:TIME){id airingAt episode media{id title{romaji english} format isAdult countryOfOrigin episodes coverImage{medium}}}}}';
let calStart = null, calFilter = 'all', calStore = null, calItems = [], calToken = 0, calMsg = '', calSelectedDay = 0, pendingCalendarItem = null, calMonthAnchor = null;
function calZone() { const z = uiPrefs.calendarZone || 'device'; return z === 'device' ? undefined : z; }
function calParts(date, includeTime = false) {
  const options = {year:'numeric', month:'2-digit', day:'2-digit'};
  if (includeTime) Object.assign(options, {hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'});
  const parts = new Intl.DateTimeFormat('en-CA', {...options, ...(calZone() ? {timeZone:calZone()} : {})}).formatToParts(date);
  const out = {}; parts.forEach(p => { if (p.type !== 'literal') out[p.type] = Number(p.value); }); return out;
}
function calDateFromEpoch(ms) { const p = calParts(new Date(ms)); return new Date(Date.UTC(p.year, p.month - 1, p.day)); }
function calMonday(d) { const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7)); return x; }
function calAddDays(d, n) { const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); x.setUTCDate(x.getUTCDate() + n); return x; }
function calDayKey(d) { return `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}-${d.getUTCDate()}`; }
function calEventDayKey(ms) { return calDayKey(calDateFromEpoch(ms)); }
function calMidnightEpoch(d) {
  const target = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  let guess = target;
  for (let i = 0; i < 5; i++) {
    const p = calParts(new Date(guess), true);
    const represented = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const diff = target - represented; guess += diff; if (!diff) break;
  }
  return guess;
}
function calKey(start) { return `${calZone() || 'device'}|${calDayKey(start)}|${uiPrefs.adultEnabled === true ? 18 : 0}`; }
async function calLoadStore() {
  if (calStore) return calStore;
  let s = null; try { s = await idbGet(CAL_KEY); } catch (_) { s = null; }
  calStore = s && typeof s === 'object' ? s : {}; return calStore;
}
async function calSaveStore() {
  const keys = Object.keys(calStore);
  if (keys.length > 12) keys.sort((a, b) => (calStore[a].savedAt || 0) - (calStore[b].savedAt || 0)).slice(0, keys.length - 12).forEach(k => delete calStore[k]);
  try { await idbSet(CAL_KEY, calStore); } catch (_) {}
}
async function calFetch(start) {
  const from = Math.floor(calMidnightEpoch(start) / 1000) - 1, to = Math.floor(calMidnightEpoch(calAddDays(start, 7)) / 1000);
  const adult = uiPrefs.adultEnabled === true, out = [], seen = new Set();
  for (let page = 1; page <= 10; page++) {
    const res = await fetch(ANILIST_URL, {method:'POST', headers:{'Content-Type':'application/json', 'Accept':'application/json'}, body: JSON.stringify({query: CAL_QUERY, variables:{from, to, page}}), cache:'no-store'});
    if (res.status === 429) { const e = new Error('limit'); e.retry = Math.max(1, Number(res.headers.get('Retry-After')) || 60); throw e; }
    if (!res.ok) throw new Error('AniList ' + res.status);
    const payload = await res.json(), p = payload && payload.data && payload.data.Page;
    if (!p || !Array.isArray(p.airingSchedules)) throw new Error('AniList');
    p.airingSchedules.forEach(a => { const m = a && a.media; if (!m || seen.has(a.id)) return; if (m.isAdult === true && !adult) return; if (m.format === 'TV_SHORT') return; seen.add(a.id); out.push({id:a.id, at:a.airingAt, ep:a.episode, ro:(m.title && m.title.romaji)||'', en:(m.title && m.title.english)||'', fmt:m.format||'', adult:m.isAdult===true, total:Number(m.episodes)||0, cover:(m.coverImage && m.coverImage.medium)||''}); });
    if (!p.pageInfo || !p.pageInfo.hasNextPage) break; await new Promise(r => setTimeout(r, 350));
  }
  return out;
}
async function calLoad(force) {
  const token = ++calToken, start = calStart, key = calKey(start); await calLoadStore();
  const cached = calStore[key], pastWeek = calMidnightEpoch(calAddDays(start, 7)) < Date.now();
  if (cached) { calItems = cached.items || []; calMsg = ''; } else { calItems = []; calMsg = t('cal.loading'); }
  renderCalendar(); if (cached && !force && (pastWeek || Date.now() - cached.savedAt < CAL_TTL)) return;
  try {
    const items = await calFetch(start); calStore[key] = {savedAt:Date.now(), items}; calSaveStore();
    if (token !== calToken) return; calItems = items; calMsg = ''; renderCalendar();
  } catch (err) { if (token !== calToken) return; calMsg = cached ? t('cal.offline') : (err && err.retry ? t('net.limitwait',{n:err.retry}) : t('cal.error')); renderCalendar(); }
}
function openCalendar() {
  if (!calStart) { const today = calDateFromEpoch(Date.now()); calStart = calMonday(today); calSelectedDay = Math.floor((today - calStart) / 86400000); }
  if (!calMonthAnchor) { const today = calDateFromEpoch(Date.now()); calMonthAnchor = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1)); }
  calLoad(false);
}
function calMineSet() {
  const set = new Set(); libraryEntries.forEach(e => { set.add(looseKey(e.title)); (e.seasons || []).forEach(x => { if (x && x.title) set.add(looseKey(x.title)); }); }); allTitles().forEach(x => set.add(looseKey(x))); return set;
}
function calSeasonParent(it) {
  const keys = [it.en, it.ro].filter(Boolean).map(looseKey);
  return libraryEntries.find(e => (e.seasons || []).some(x => keys.includes(looseKey(x.title)))) || null;
}
function renderCalendar() {
  const list = $('calList'), strip = $('calStrip'); if (!list || !strip || !calStart) return;
  const loc = locTag(), dateFmt = d => d.toLocaleDateString(loc, {day:'numeric', month:'short', timeZone:'UTC'});
  $('calWeekLabel').textContent = `${dateFmt(calStart)} – ${dateFmt(calAddDays(calStart, 6))}`;
  if (!calMonthAnchor) calMonthAnchor = new Date(Date.UTC(calStart.getUTCFullYear(), calStart.getUTCMonth(), 1));
  const monthLabel = $('calMonthLabel'); if (monthLabel) monthLabel.textContent = calMonthAnchor.toLocaleDateString(loc, {month:'long', year:'numeric', timeZone:'UTC'});
  $('calAll')?.classList.toggle('active', calFilter === 'all'); $('calMine')?.classList.toggle('active', calFilter === 'mine');
  const mine = calMineSet(), mineName = it => [it.en, it.ro].find(n => n && mine.has(looseKey(n))) || '';
  let items = calItems.filter(it => it.fmt !== 'TV_SHORT').sort((a,b) => a.at - b.at || a.id - b.id); if (calFilter === 'mine') items = items.filter(it => mineName(it));
  const byDay = new Map(); items.forEach(it => { const k = calEventDayKey(it.at * 1000); if (!byDay.has(k)) byDay.set(k, []); byDay.get(k).push(it); });
  const todayKey = calDayKey(calDateFromEpoch(Date.now())), now = Date.now(); strip.innerHTML = ''; list.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    const day = calAddDays(calStart, i), k = calDayKey(day), rows = byDay.get(k) || [], isToday = k === todayKey;
    const pill = document.createElement('button'); pill.type = 'button'; pill.className = 'cal-pill' + (isToday ? ' is-today' : '') + (i === calSelectedDay ? ' is-selected' : '') + (rows.length ? '' : ' is-zero');
    const wd = document.createElement('small'); wd.textContent = day.toLocaleDateString(loc, {weekday:'short', timeZone:'UTC'});
    const num = document.createElement('b'); num.textContent = String(day.getUTCDate()); const cnt = document.createElement('small'); cnt.textContent = String(rows.length);
    pill.append(wd, num, cnt); pill.setAttribute('aria-pressed', String(i === calSelectedDay));
    pill.addEventListener('click', () => { calSelectedDay = i; renderCalendar(); }); strip.append(pill);
  }
  const day = calAddDays(calStart, calSelectedDay), k = calDayKey(day), rows = byDay.get(k) || [], isToday = k === todayKey;
  const sec = document.createElement('section'); sec.className = 'cal-day' + (isToday ? ' is-today' : '');
  const head = document.createElement('div'); head.className = 'cal-day-head';
  const hl = document.createElement('span'); hl.textContent = day.toLocaleDateString(loc, {weekday:'long', day:'numeric', month:'long', timeZone:'UTC'}); if (isToday) { const tg = document.createElement('span'); tg.className = 'cal-tag'; tg.textContent = t('cal.today'); hl.append(tg); }
  const hc = document.createElement('span'); hc.className = 'cal-day-count'; hc.textContent = t(rows.length === 1 ? 'cal.ep.one' : 'cal.ep.other', {n:rows.length}); head.append(hl,hc); sec.append(head);
  const loadingNow = !calItems.length && calMsg === t('cal.loading');
  if (loadingNow) { for (let i = 0; i < 3; i++) { const r = document.createElement('div'); r.className = 'cal-skel-row'; r.setAttribute('aria-hidden', 'true'); r.innerHTML = '<div></div><div class="cv"></div><div></div>'; sec.append(r); } }
  else if (!rows.length) { const e = document.createElement('div'); e.className = 'cal-empty'; const ic = document.createElement('span'); ic.className = 'ico'; ic.textContent = calFilter === 'mine' && !items.length ? '☆' : '☾'; const tx = document.createElement('span'); tx.textContent = calFilter === 'mine' && !items.length ? t('cal.nomine') : t('cal.empty'); e.append(ic, tx); sec.append(e); }
  rows.forEach(it => {
    const name = mineName(it), title = it.en || it.ro;
    const row = document.createElement('div'); row.className = 'cal-ep' + (name ? ' is-mine' : '');
    const time = document.createElement('div'); time.className = 'cal-time'; const diffMin = Math.round((it.at * 1000 - now) / 60000); time.textContent = new Date(it.at * 1000).toLocaleTimeString(loc, {hour:'2-digit', minute:'2-digit', ...(calZone() ? {timeZone:calZone()} : {})});
    let cover; if (it.cover) { cover = document.createElement('img'); cover.className = 'cal-cover'; cover.src = it.cover; cover.alt = ''; cover.loading = 'lazy'; } else { cover = document.createElement('div'); cover.className = 'cal-cover-ph'; cover.textContent = '▧'; }
    const info = document.createElement('div'); info.className = 'cal-info'; const ti = document.createElement('div'); ti.className = 'cal-title'; ti.textContent = title;
    const sub = document.createElement('div'); sub.className = 'cal-sub'; sub.textContent = [t('cal.ep',{n:it.ep}), FORMAT_LABELS[it.fmt] || it.fmt, it.adult ? '18+' : ''].filter(Boolean).join(' · ');
    if (name) { const tg = document.createElement('span'); tg.className = 'cal-tag-mine'; tg.textContent = '✓ ' + t('cal.mineb'); sub.prepend(tg); }
    if (isToday) { const rel = document.createElement('div'); rel.className = 'cal-rel' + (diffMin <= 0 && diffMin > -30 ? ' live' : ''); rel.textContent = diffMin <= 0 ? t(diffMin > -30 ? 'cal.live' : 'cal.aired') : diffMin < 60 ? t('cal.inm', {n:diffMin}) : t('cal.inh', {n:Math.round(diffMin / 60)}); info.append(ti, sub, rel); } else info.append(ti, sub);
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn btn-secondary cal-act';
    const lib = libraryMap(), direct = [it.en, it.ro].map(n => n && lib.get(looseKey(n))).find(Boolean), seasonParent = direct ? null : calSeasonParent(it);
    const isOpen = !!(direct || seasonParent || name); btn.textContent = isOpen ? '↗' : '+'; btn.title = t(isOpen ? 'chip.open' : 'chip.create'); btn.setAttribute('aria-label', btn.title);
    btn.addEventListener('click', () => { if (direct) openEntryView(direct); else if (seasonParent) openEntryView(seasonParent); else if (name) openLibraryFor(name); else openCalendarSeasonPicker(it); });
    row.append(time,cover,info,btn); sec.append(row);
  });
  list.append(sec);
  $('calStatus').textContent = loadingNow ? '' : calMsg; $('calStatus').style.display = (loadingNow || !calMsg) ? 'none' : ''; const infoParts = []; if (calItems.length) { infoParts.push(t('cal.source')); infoParts.push(t('cal.unverified')); } $('calInfo').textContent = infoParts.join(' · '); $('calInfoBtn').classList.toggle('hidden', !infoParts.length); if (!infoParts.length) $('calInfo').classList.add('hidden');
}
function openCalendarSeasonPicker(item) {
  pendingCalendarItem = item; const select = $('calendarParentSelect'); if (!select) return;
  select.innerHTML = ''; const create = document.createElement('option'); create.value = ''; create.textContent = t('cal.link.none'); select.append(create);
  libraryEntries.slice().sort((a,b) => a.title.localeCompare(b.title, locTag(), {sensitivity:'base'})).forEach(entry => { const o = document.createElement('option'); o.value = entry.id; o.textContent = entry.title; select.append(o); });
  $('calendarSeasonDescription').textContent = item.en || item.ro; $('calendarSeasonConfirm').textContent = t('cal.link.create');
  $('calendarParentSelect').dispatchEvent(new Event('change')); $('calendarSeasonConfirm').disabled = false; openOverlay('calendarSeasonOverlay');
}
$('calendarParentSelect')?.addEventListener('change', () => { if ($('calendarSeasonConfirm')) $('calendarSeasonConfirm').textContent = t($('calendarParentSelect').value ? 'cal.link.add' : 'cal.link.create'); });
$('calendarSeasonCancel')?.addEventListener('click', () => { pendingCalendarItem = null; closeOverlay('calendarSeasonOverlay'); });
$('calendarSeasonConfirm')?.addEventListener('click', async () => {
  const item = pendingCalendarItem, parentId = $('calendarParentSelect')?.value; if (!item) return;
  if (!parentId) { closeOverlay('calendarSeasonOverlay'); pendingCalendarItem = null; openLibraryEditor(null, item.en || item.ro, item.cover || ''); return; }
  const parent = libraryEntries.find(e => e.id === parentId); if (!parent) return;
  if ((parent.seasons || []).some(x => looseKey(x.title) === looseKey(item.en || item.ro))) { showToast(t('already.added')); return; }
  if ((parent.seasons || []).length >= 60) { showToast(t('season.limit')); return; }
  const btn = $('calendarSeasonConfirm'); btn.disabled = true;
  try {
    let cover = item.cover ? await coverToData(item.cover, 160, 240, 0.7) : ''; if (!cover) cover = item.cover || '';
    parent.seasons = [...(parent.seasons || []), clampSeason({id:makeId(), title:item.en || item.ro, cover, episodes:item.total || 0, watched:0}, (parent.seasons || []).length)];
    if (!(await saveLibrary())) { parent.seasons.pop(); showToast(t('cal.link.failed')); return; }
    closeOverlay('calendarSeasonOverlay'); pendingCalendarItem = null; renderLibrary(); openEntryView(parent); showToast(t('cal.link.done',{title:parent.title}));
  } finally { btn.disabled = false; }
});
$('calPrev')?.addEventListener('click', () => { calStart = calAddDays(calStart || calMonday(calDateFromEpoch(Date.now())), -7); calSelectedDay = 0; calMonthAnchor = new Date(Date.UTC(calStart.getUTCFullYear(), calStart.getUTCMonth(), 1)); calLoad(false); });
$('calNext')?.addEventListener('click', () => { calStart = calAddDays(calStart || calMonday(calDateFromEpoch(Date.now())), 7); calSelectedDay = 0; calMonthAnchor = new Date(Date.UTC(calStart.getUTCFullYear(), calStart.getUTCMonth(), 1)); calLoad(false); });
$('calMonthPrev')?.addEventListener('click', () => { const base = calMonthAnchor || new Date(); calMonthAnchor = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth()-1, 1)); calStart = calMonday(calMonthAnchor); calSelectedDay = 0; calLoad(false); });
$('calMonthNext')?.addEventListener('click', () => { const base = calMonthAnchor || new Date(); calMonthAnchor = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth()+1, 1)); calStart = calMonday(calMonthAnchor); calSelectedDay = 0; calLoad(false); });
$('calToday')?.addEventListener('click', () => { const today = calDateFromEpoch(Date.now()); calStart = calMonday(today); calSelectedDay = Math.floor((today - calStart) / 86400000); calMonthAnchor = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1)); calLoad(true); });
$('calAll')?.addEventListener('click', () => { calFilter = 'all'; renderCalendar(); });
$('calInfoBtn')?.addEventListener('click', () => { const b = $('calInfo'); b.classList.toggle('hidden'); $('calInfoBtn').setAttribute('aria-expanded', String(!b.classList.contains('hidden'))); });
$('calMine')?.addEventListener('click', () => { calFilter = 'mine'; renderCalendar(); });
$('languageSelect')?.addEventListener('change', e => setLang(e.target.value));
$('countrySelect')?.addEventListener('change', e => { uiPrefs.calendarZone = e.target.value || 'device'; savePrefs(); calStart = null; const today = calDateFromEpoch(Date.now()); calStart = calMonday(today); calSelectedDay = Math.floor((today - calStart) / 86400000); calMonthAnchor = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1)); if (currentSection === 'calendar') calLoad(true); });

/* ============ DISCOVER (7.4) ============ */
const DISC_KEY = 'anime-ranking-discover-v1';
const DISC_TTL = 12 * 3600 * 1000;
const DISC_GENRES = ['Action', 'Adventure', 'Comedy', 'Drama', 'Ecchi', 'Fantasy', 'Horror', 'Mahou Shoujo', 'Mecha', 'Music', 'Mystery', 'Psychological', 'Romance', 'Sci-Fi', 'Slice of Life', 'Sports', 'Supernatural', 'Thriller'];
const DISC_FIELDS = 'id title{romaji english} format seasonYear episodes genres isAdult averageScore popularity coverImage{large} bannerImage';
let discOrigin = '', discMode = 'popular', discStore = null, discQueue = Promise.resolve(), discObserver = null, discToken = 0, discSearchTimer = 0;
let discFeatureItems = [], discFeatureIndex = 0, discFeatureTimer = 0, discFeaturePauseUntil = 0;
const discDescCache = new Map();
const discSleep = ms => new Promise(r => setTimeout(r, ms));
async function discLoadStore() {
  if (discStore) return discStore;
  let s = null; try { s = await idbGet(DISC_KEY); } catch (_) { s = null; }
  discStore = s && typeof s === 'object' ? s : {}; return discStore;
}
function discSaveStore() { try { idbSet(DISC_KEY, discStore); } catch (_) {} }
async function aniQuery(query) {
  const res = await fetch(ANILIST_URL, {method:'POST', headers:{'Content-Type':'application/json', 'Accept':'application/json'}, body: JSON.stringify({query}), cache:'no-store'});
  if (res.status === 429) { const e = new Error('limit'); e.retry = Math.max(1, Number(res.headers.get('Retry-After')) || 60); throw e; }
  const j = await res.json().catch(() => null);
  if (!res.ok || !j || !j.data) throw new Error((j && j.errors && j.errors[0] && j.errors[0].message) || ('AniList ' + res.status));
  return j.data;
}
function discSchedule(fn, token) {
  const run = discQueue.then(() => { if (token !== undefined && token !== discToken) { const e = new Error('stale'); e.stale = true; throw e; } return fn(); });
  discQueue = run.then(() => discSleep(650), e => (e && e.stale ? undefined : discSleep(650)));
  return run;
}
function discNorm(m) {
  return {id:m.id, ro:(m.title && m.title.romaji) || '', en:(m.title && m.title.english) || '', fmt:m.format || '', year:m.seasonYear || 0, eps:m.episodes || 0, genres:Array.isArray(m.genres) ? m.genres : [], adult:m.isAdult === true, score:m.averageScore || 0, pop:m.popularity || 0, cover:(m.coverImage && m.coverImage.large) || '', banner:m.bannerImage || ''};
}
const discAdultArg = () => (uiPrefs.adultEnabled === true ? '' : ',isAdult:false') + (discOrigin ? `,countryOfOrigin:${JSON.stringify(discOrigin)}` : '');
function discOwned(it) {
  const keys = [it.en, it.ro].filter(Boolean).map(looseKey), lib = libraryMap();
  for (const k of keys) if (lib.has(k)) return {kind:'lib', entry:lib.get(k)};
  const par = libraryEntries.find(e => (e.seasons || []).some(x => keys.includes(looseKey(x.title))));
  if (par) return {kind:'season', entry:par};
  const rk = rankingMap(); if (keys.some(k => rk.has(k))) return {kind:'rank', entry:null};
  return null;
}
const DISC_ORIGINS = [['', 'disc.origin.all'], ['JP', 'disc.origin.JP'], ['CN', 'disc.origin.CN'], ['KR', 'disc.origin.KR'], ['TW', 'disc.origin.TW']];
function discRecent() { try { return JSON.parse(localStorage.getItem('anime-ranking-disc-recent') || '[]').filter(x => typeof x === 'string').slice(0, 6); } catch (_) { return []; } }
function discAddRecent(q) { try { const l = [q, ...discRecent().filter(x => x.toLowerCase() !== q.toLowerCase())].slice(0, 6); localStorage.setItem('anime-ranking-disc-recent', JSON.stringify(l)); } catch (_) {} }
function discRemoveRecent(q) { try { localStorage.setItem('anime-ranking-disc-recent', JSON.stringify(discRecent().filter(x => x.toLowerCase() !== String(q).toLowerCase()))); } catch (_) {} discShowRecent(); }
async function discFetchList(mode, genre, token, limit = 20) {
  const sort = mode === 'trending' ? 'TRENDING_DESC' : 'POPULARITY_DESC';
  const q = `query{Page(perPage:${limit}){media(type:ANIME,sort:[${sort}],format_not_in:[TV_SHORT,SPECIAL,MUSIC]${genre ? `,genre:${JSON.stringify(genre)}` : ''}${discAdultArg()}){${DISC_FIELDS}}}}`;
  const data = await discSchedule(() => aniQuery(q), token);
  const list = data && data.Page && data.Page.media;
  if (!Array.isArray(list)) throw new Error('AniList');
  return list.map(discNorm);
}
function discTitle(it) { return it.en || it.ro; }
function discCard(it, rank) {
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'disc-card';
  const cv = document.createElement('div'); cv.className = 'disc-cv';
  if (it.cover) { const im = document.createElement('img'); im.src = it.cover; im.alt = ''; im.loading = 'lazy'; cv.append(im); } else cv.textContent = '▧';
  if (rank) { const r = document.createElement('span'); r.className = 'disc-rank' + (rank <= 3 ? ' top' : ''); r.textContent = String(rank); cv.append(r); }
  if (it.score) { const sc = document.createElement('span'); sc.className = 'disc-score'; sc.textContent = (it.score / 10).toFixed(1); cv.append(sc); }
  const own = discOwned(it);
  if (own) { const h = document.createElement('span'); h.className = 'disc-have disc-have-' + own.kind; h.textContent = own.kind === 'lib' ? '✓' : own.kind === 'season' ? '↳ ✓' : '🏆'; h.title = t('disc.have.' + own.kind, {title:own.entry ? own.entry.title : ''}); cv.append(h); }
  const ti = document.createElement('div'); ti.className = 'disc-title'; ti.textContent = discTitle(it);
  const meta = document.createElement('div'); meta.className = 'disc-meta';
  meta.textContent = [FORMAT_LABELS[it.fmt] || it.fmt, it.year || '', it.adult ? '18+' : ''].filter(Boolean).join(' · ');
  btn.append(cv, ti, meta);
  btn.addEventListener('click', () => openDiscoverDetail(it));
  return btn;
}
function discBlockTitle(genre) { return genre || t(discMode === 'trending' ? 'disc.all.trending' : 'disc.all.popular'); }
function discFillRow(row, list, block) {
  row.innerHTML = '';
  if (!list.length) { const m = document.createElement('div'); m.className = 'disc-msg'; m.textContent = t('disc.none'); row.append(m); return; }
  const expanded = row.classList.contains('expanded');
  if (block && !expanded) block._items = list;
  list.forEach((it, i) => row.append(discCard(it, i + 1)));
  if (block && !expanded) {
    const end = document.createElement('button'); end.type = 'button'; end.className = 'disc-endcard';
    end.innerHTML = '<span class="circle" aria-hidden="true">›</span><span></span>'; end.lastChild.textContent = t('disc.seeall');
    end.addEventListener('click', () => block.querySelector('.disc-more')?.click()); row.append(end);
  }
}
async function discToggleAll(block, row, more) {
  const genre = block.dataset.genre;
  if (row.classList.contains('expanded')) { row.classList.remove('expanded'); more.textContent = t('disc.seeall'); if (block._items) discFillRow(row, block._items, block); return; }
  row.classList.add('expanded'); more.textContent = t('disc.less');
  const token = discToken, mode = discMode, key = `${mode}|${genre || '*'}|full|${uiPrefs.adultEnabled === true ? 18 : 0}|${discOrigin}`;
  await discLoadStore();
  const c = discStore[key];
  if (c && Date.now() - c.savedAt < DISC_TTL) { discFillRow(row, c.items, block); return; }
  row.innerHTML = ''; for (let i = 0; i < 12; i++) { const sk = document.createElement('div'); sk.className = 'disc-card'; sk.setAttribute('aria-hidden', 'true'); sk.innerHTML = '<div class="disc-cv disc-skel"></div><div class="disc-skel-line"></div>'; row.append(sk); }
  try {
    const items = await discFetchList(mode, genre, token, 50);
    discStore[key] = {savedAt: Date.now(), items}; discSaveStore();
    if (token === discToken && row.classList.contains('expanded')) discFillRow(row, items, block);
  } catch (err) {
    if (token !== discToken) return;
    if (c) { discFillRow(row, c.items, block); return; }
    row.classList.remove('expanded'); more.textContent = t('disc.seeall'); if (block._items) discFillRow(row, block._items, block);
    showToast(err && err.retry ? t('net.limitwait', {n:err.retry}) : t('disc.error'));
  }
}
function discHideEmptyGenre(genre) { if (!genre) return; const block = [...document.querySelectorAll('.disc-block')].find(x => x.dataset.genre === genre); if (block) block.hidden = true; const chip = [...document.querySelectorAll('.disc-genre-chip')].find(x => x.dataset.genre === genre); if (chip) chip.hidden = true; }
async function discLoadBlock(block) {
  if (block.dataset.loaded === '1') return; block.dataset.loaded = '1';
  const genre = block.dataset.genre, row = block.querySelector('.disc-row'), mode = discMode, token = discToken;
  const key = `${mode}|${genre || '*'}|${uiPrefs.adultEnabled === true ? 18 : 0}|${discOrigin}`;
  await discLoadStore();
  const c = discStore[key];
  if (c && Date.now() - c.savedAt < DISC_TTL) { if (genre && !c.items.length) { discHideEmptyGenre(genre); return; } if (!genre) discRenderFeatured(c.items); discFillRow(row, c.items, block); return; }
  row.innerHTML = ''; for (let i = 0; i < 7; i++) { const sk = document.createElement('div'); sk.className = 'disc-card'; sk.setAttribute('aria-hidden', 'true'); sk.innerHTML = '<div class="disc-cv disc-skel"></div><div class="disc-skel-line"></div><div class="disc-skel-line short"></div>'; row.append(sk); }
  try {
    const items = await discFetchList(mode, genre, token);
    discStore[key] = {savedAt: Date.now(), items}; discSaveStore();
    if (token === discToken) { if (genre && !items.length) { discHideEmptyGenre(genre); return; } if (!genre) discRenderFeatured(items); discFillRow(row, items, block); }
  } catch (err) {
    if (token !== discToken || (err && err.stale)) { block.dataset.loaded = '0'; return; }
    if (c) { discFillRow(row, c.items, block); return; }
    row.innerHTML = ''; const m = document.createElement('div'); m.className = 'disc-msg';
    m.append(document.createTextNode((err && err.retry ? t('net.limitwait', {n:err.retry}) : t('disc.error')) + ' '));
    const rb = document.createElement('button'); rb.type = 'button'; rb.className = 'btn btn-secondary btn-sm'; rb.textContent = t('disc.retry');
    rb.addEventListener('click', () => { block.dataset.loaded = '0'; discLoadBlock(block); });
    m.append(rb); row.append(m);
  }
}
function discRenderChips() {
  const o = $('discoverOrigin'), grid = $('genreGrid');
  if (o) { o.innerHTML = ''; DISC_ORIGINS.forEach(([code, key]) => { const b = document.createElement('button'); b.type = 'button'; b.className = discOrigin === code ? 'active' : ''; b.textContent = t(key); b.addEventListener('click', () => { if (discOrigin === code) return; discOrigin = code; renderDiscover(); if (($('discoverSearch')?.value || '').trim()) discRunSearch(); }); o.append(b); }); }
  if (grid) { grid.innerHTML = ''; DISC_GENRES.forEach((name, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'genre-tile disc-genre-chip'; b.dataset.genre = name; b.style.setProperty('--genre-hue', String((i * 37 + 205) % 360)); b.textContent = name; b.addEventListener('click', () => { closeOverlay('genreOverlay'); if (($('discoverSearch')?.value || '').trim()) { $('discoverSearch').value = ''; discRunSearch(); } setTimeout(() => { const el = $('discBlock' + (i + 1)); if (el && !el.hidden) el.scrollIntoView({behavior: scrollBehavior(), block:'start'}); }, 80); }); grid.append(b); }); }
}
function discStopFeatured() {
  if (discFeatureTimer) clearInterval(discFeatureTimer);
  discFeatureTimer = 0;
}
function discShowFeatured(index) {
  const host = $('discoverFeatured'); if (!host || !discFeatureItems.length) return;
  discFeatureIndex = (index + discFeatureItems.length) % discFeatureItems.length;
  const it = discFeatureItems[discFeatureIndex];
  const card = host.querySelector('.disc-feature');
  if (!card) return;
  const image = it.banner || it.cover;
  card.style.backgroundImage = image
    ? `linear-gradient(90deg,rgba(8,10,20,.96) 0%,rgba(8,10,20,.72) 48%,rgba(8,10,20,.12) 100%),linear-gradient(0deg,rgba(8,10,20,.72),transparent 68%),url(${JSON.stringify(image)})`
    : 'linear-gradient(135deg,#252d42,#111827)';
  card.classList.remove('is-changing');
  void card.offsetWidth;
  card.classList.add('is-changing');
  card.querySelector('.disc-feature-title').textContent = discTitle(it);
  card.querySelector('.disc-feature-meta').textContent = [it.year || '', FORMAT_LABELS[it.fmt] || it.fmt, it.score ? `★ ${(it.score / 10).toFixed(1)}` : '', ...(it.genres || []).slice(0,2)].filter(Boolean).join(' · ');
  card.setAttribute('aria-label', `${discTitle(it)}. ${t('chip.create')}`);
  card.onclick = () => { if (card.dataset.swiped === '1') { card.dataset.swiped = '0'; return; } openDiscoverDetail(discFeatureItems[discFeatureIndex]); };
  host.querySelectorAll('.disc-feature-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === discFeatureIndex);
    dot.setAttribute('aria-current', i === discFeatureIndex ? 'true' : 'false');
  });
}
function discStartFeatured() {
  discStopFeatured();
  if (discFeatureItems.length < 2 || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  discFeatureTimer = setInterval(() => {
    if (document.hidden || Date.now() < discFeaturePauseUntil || currentSection !== 'discover') return;
    discShowFeatured(discFeatureIndex + 1);
  }, 5200);
}
function discRenderFeatured(items) {
  const host = $('discoverFeatured'); if (!host) return;
  discStopFeatured();
  discFeatureItems = (Array.isArray(items) ? items : [items]).filter(Boolean)
    .filter((it, i, a) => a.findIndex(x => x.id === it.id) === i).slice(0, 7);
  discFeatureIndex = 0;
  host.innerHTML = '';
  if (!discFeatureItems.length) { host.classList.add('hidden'); return; }
  host.classList.remove('hidden');
  const card = document.createElement('button'); card.type = 'button'; card.className = 'disc-feature';
  const copy = document.createElement('span'); copy.className = 'disc-feature-copy';
  const eyebrow = document.createElement('span'); eyebrow.className = 'disc-feature-eyebrow'; eyebrow.textContent = t('disc.all.' + (discMode === 'trending' ? 'trending' : 'popular'));
  const title = document.createElement('strong'); title.className = 'disc-feature-title';
  const meta = document.createElement('span'); meta.className = 'disc-feature-meta';
  const action = document.createElement('span'); action.className = 'disc-feature-action'; action.textContent = t('chip.create');
  copy.append(eyebrow, title, meta, action); card.append(copy);
  let featurePointerStart = null;
  card.addEventListener('pointerdown', e => { featurePointerStart = e.clientX; }, {passive:true});
  card.addEventListener('pointerup', e => {
    if (featurePointerStart === null) return;
    const dx = e.clientX - featurePointerStart; featurePointerStart = null;
    if (Math.abs(dx) > 42) { card.dataset.swiped = '1'; discFeaturePauseUntil = Date.now() + 10000; discShowFeatured(discFeatureIndex + (dx < 0 ? 1 : -1)); }
  }, {passive:true});
  const controls = document.createElement('div'); controls.className = 'disc-feature-controls';
  const prev = document.createElement('button'); prev.type = 'button'; prev.className = 'disc-feature-arrow'; prev.textContent = '‹'; prev.setAttribute('aria-label','Previous featured anime');
  const dots = document.createElement('div'); dots.className = 'disc-feature-dots';
  discFeatureItems.forEach((it, i) => {
    const dot = document.createElement('button'); dot.type = 'button'; dot.className = 'disc-feature-dot';
    dot.setAttribute('aria-label', `Show featured anime ${i + 1}`);
    dot.addEventListener('click', e => { e.stopPropagation(); discFeaturePauseUntil = Date.now() + 10000; discShowFeatured(i); });
    dots.append(dot);
  });
  const next = document.createElement('button'); next.type = 'button'; next.className = 'disc-feature-arrow'; next.textContent = '›'; next.setAttribute('aria-label','Next featured anime');
  prev.addEventListener('click', e => { e.stopPropagation(); discFeaturePauseUntil = Date.now() + 10000; discShowFeatured(discFeatureIndex - 1); });
  next.addEventListener('click', e => { e.stopPropagation(); discFeaturePauseUntil = Date.now() + 10000; discShowFeatured(discFeatureIndex + 1); });
  controls.append(prev, dots, next); host.append(card, controls);
  host.onpointerdown = () => { discFeaturePauseUntil = Date.now() + 10000; };
  host.onfocusin = () => { discFeaturePauseUntil = Date.now() + 10000; };
  discShowFeatured(0); discStartFeatured();
}
function renderDiscover() {
  const rows = $('discoverRows'); if (!rows) return;
  discToken++; rows.innerHTML = ''; discRenderChips();
  const featured = $('discoverFeatured'); discStopFeatured(); discFeatureItems = []; if (featured) { featured.innerHTML = ''; featured.classList.add('hidden'); }
  $('discModePop')?.classList.toggle('active', discMode === 'popular'); $('discModeTrend')?.classList.toggle('active', discMode === 'trending');
  if (discObserver) discObserver.disconnect();
  const blocks = [];
  ['', ...DISC_GENRES].forEach(g => {
    const block = document.createElement('section'); block.className = 'disc-block'; block.dataset.genre = g; block.style.setProperty('--genre-hue', String((DISC_GENRES.indexOf(g) * 37 + 205) % 360));
    const head = document.createElement('div'); head.className = 'disc-head';
    block.id = 'discBlock' + (g ? DISC_GENRES.indexOf(g) + 1 : 0);
    const h = document.createElement('h3'); h.textContent = discBlockTitle(g);
    const more = document.createElement('button'); more.type = 'button'; more.className = 'disc-more'; more.textContent = t('disc.seeall');
    head.append(h, more);
    const row = document.createElement('div'); row.className = 'disc-row';
    more.addEventListener('click', () => discToggleAll(block, row, more));
    block.append(head, row); rows.append(block); blocks.push(block);
  });
  if ('IntersectionObserver' in window) {
    discObserver = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { discObserver.unobserve(en.target); discLoadBlock(en.target); } }), {rootMargin:'400px 0px'});
    blocks.forEach(b => discObserver.observe(b));
  } else blocks.forEach(b => discLoadBlock(b));
}
$('discGenreBtn')?.addEventListener('click', () => openOverlay('genreOverlay'));
$('genreClose')?.addEventListener('click', () => closeOverlay('genreOverlay'));
(function () {
  const sync = () => document.body.classList.toggle('no-scroll', !!document.querySelector('#discoverOverlay.open, #genreOverlay.open'));
  ['discoverOverlay', 'genreOverlay'].forEach(id => { const el = $(id); if (el) new MutationObserver(sync).observe(el, {attributes:true, attributeFilter:['class']}); });
})();
function openDiscover() { if (!$('discoverRows').children.length) renderDiscover(); }
async function discRunSearch() {
  const q = ($('discoverSearch')?.value || '').trim(), box = $('discoverResults'), rows = $('discoverRows'), status = $('discoverStatus');
  if (!box || !rows || !status) return;
  const token = ++discToken;
  $('discClear')?.classList.toggle('hidden', !q);
  if (!q) { box.classList.add('hidden'); rows.classList.remove('hidden'); box.innerHTML = ''; status.textContent = ''; renderDiscover(); return; }
  rows.classList.add('hidden'); box.classList.remove('hidden'); status.textContent = t('searching');
  try {
    const data = await discSchedule(() => aniQuery(`query{Page(perPage:20){media(search:${JSON.stringify(q)},type:ANIME,sort:[SEARCH_MATCH],format_not_in:[TV_SHORT]${discAdultArg()}){${DISC_FIELDS}}}}`), token);
    if (token !== discToken) return;
    const list = ((data.Page && data.Page.media) || []).map(discNorm);
    box.innerHTML = ''; const grid = document.createElement('div'); grid.className = 'disc-grid'; list.forEach(it => grid.append(discCard(it, 0))); box.append(grid);
    status.textContent = list.length ? t('net.results', {n:list.length, src:'AniList'}) : t('net.none');
    if (list.length) discAddRecent(q);
  } catch (err) { if (token === discToken) status.textContent = err && err.retry ? t('net.limitwait', {n:err.retry}) : t('disc.error'); }
}
function cleanAniText(s) {
  const flat = String(s || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/~!([\s\S]*?)!~/g, '[spoiler]').replace(/img\d*\([^)]*\)/gi, '').replace(/[\u200b]/g, '');
  const ta = document.createElement('textarea'); ta.innerHTML = flat; return ta.value.replace(/\n{3,}/g, '\n\n').trim();
}
async function discGetDescription(id) {
  if (discDescCache.has(id)) return discDescCache.get(id);
  const data = await aniQuery(`query{Media(id:${Number(id)},type:ANIME){description(asHtml:false)}}`);
  const d = cleanAniText(data.Media && data.Media.description).slice(0, 4000); discDescCache.set(id, d); return d;
}
function openDiscoverDetail(it) {
  const box = $('discoverDetail'); if (!box) return; box.innerHTML = '';
  if (it.cover) { const bg = document.createElement('div'); bg.className = 'disc-detail-bg'; bg.style.backgroundImage = `url(${JSON.stringify(it.cover)})`; box.append(bg); }
  const wrap = document.createElement('div'); wrap.className = 'disc-detail';
  const cv = document.createElement('div'); cv.className = 'entry-cover';
  if (it.cover) { const im = document.createElement('img'); im.src = it.cover; im.alt = ''; cv.append(im); } else cv.textContent = '▧';
  const main = document.createElement('div'); main.className = 'disc-detail-main';
  const h = document.createElement('h3'); h.className = 'entry-view-title'; h.textContent = discTitle(it); main.append(h);
  const badges = document.createElement('div'); badges.className = 'entry-view-badges';
  [it.score ? `★ ${(it.score / 10).toFixed(1)}` : '', FORMAT_LABELS[it.fmt] || it.fmt, it.year || '', it.eps ? `${it.eps} ${t('ep')}` : '', it.adult ? '18+' : ''].filter(Boolean).forEach(x => badges.append(makeBadge(String(x), '')));
  main.append(badges);
  if (it.genres.length) { const g = document.createElement('div'); g.className = 'genre-chips'; g.style.marginTop = '8px'; it.genres.forEach(n => { const c = document.createElement('span'); c.className = 'genre-chip'; c.textContent = n; g.append(c); }); main.append(g); }
  const own = discOwned(it);
  if (own) { const st = document.createElement('div'); st.className = 'disc-status disc-have-' + own.kind; st.textContent = t('disc.have.' + own.kind, {title:own.entry ? own.entry.title : ''}); main.append(st); }
  wrap.append(cv, main); box.append(wrap);
  const plot = document.createElement('div'); plot.className = 'pv-review'; plot.style.margin = '14px 0'; plot.textContent = t('disc.plot.loading'); box.append(plot);
  let desc = '';
  discGetDescription(it.id).then(d => { desc = d; plot.textContent = d || t('disc.plot.none'); }).catch(() => { plot.textContent = t('disc.plot.none'); });
  const act = document.createElement('div'); act.className = 'modal-actions disc-actions';
  const close = document.createElement('button'); close.type = 'button'; close.className = 'btn btn-quiet'; close.textContent = t('close'); close.addEventListener('click', () => closeOverlay('discoverOverlay'));
  const have = own && own.entry ? own.entry : null;
  const go = document.createElement('button'); go.type = 'button'; go.className = 'btn btn-primary'; go.textContent = have ? t('chip.open') : t('chip.create');
  go.addEventListener('click', async () => {
    if (have) { closeOverlay('discoverOverlay'); openEntryView(have); return; }
    go.disabled = true;
    try {
      if (!desc) { try { desc = await discGetDescription(it.id); } catch (_) {} }
      const copy = it.cover ? await coverToData(it.cover, 600, 900, 0.78) : '';
      closeOverlay('discoverOverlay');
      openLibraryEditor(null, discTitle(it), copy || it.cover || '');
      draftSynopsis = desc; draftAnilistId = it.id; addGenres(it.genres);
    } finally { go.disabled = false; }
  });
  act.append(close, go); box.append(act);
  openOverlay('discoverOverlay');
}
$('discModePop')?.addEventListener('click', () => { if (discMode === 'popular') return; discMode = 'popular'; renderDiscover(); });
$('discModeTrend')?.addEventListener('click', () => { if (discMode === 'trending') return; discMode = 'trending'; renderDiscover(); });
$('discoverSearch')?.addEventListener('input', () => { clearTimeout(discSearchTimer); discSearchTimer = setTimeout(discRunSearch, 450); });
$('discClear')?.addEventListener('click', () => { $('discoverSearch').value = ''; discRunSearch(); discShowRecent(); $('discoverSearch').focus(); });
function discShowRecent() {
  const box = $('discoverRecent'); if (!box) return; box.innerHTML = '';
  const l = ($('discoverSearch')?.value || '').trim() ? [] : discRecent();
  box.classList.toggle('hidden', !l.length);
  l.forEach(q => {
    const item = document.createElement('span'); item.className = 'disc-recent-item';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'disc-chip small disc-recent-query'; b.textContent = '↺ ' + q; b.addEventListener('click', () => { $('discoverSearch').value = q; discRunSearch(); discShowRecent(); });
    const del = document.createElement('button'); del.type = 'button'; del.className = 'disc-recent-delete'; del.textContent = '×'; del.title = t('rev.remove'); del.setAttribute('aria-label', t('rev.remove') + ': ' + q); del.addEventListener('click', e => { e.stopPropagation(); discRemoveRecent(q); });
    item.append(b, del); box.append(item);
  });
}
$('discoverSearch')?.addEventListener('focus', discShowRecent);
$('discoverSearch')?.addEventListener('input', discShowRecent);
$('discoverClose')?.addEventListener('click', () => closeOverlay('discoverOverlay'));

/* ----- plot + reviews inside library entries ----- */
async function resolveAniListId(entry) {
  if (entry.anilistId) return entry.anilistId;
  const data = await aniQuery(`query{Page(perPage:6){media(search:${JSON.stringify(entry.title)},type:ANIME,sort:[SEARCH_MATCH]){id title{romaji english} description(asHtml:false)}}}`);
  const list = (data.Page && data.Page.media) || [];
  let best = null, bestScore = 0;
  list.forEach(m => { const s = Math.max(fuzzyScore(entry.title, (m.title && m.title.english) || ''), fuzzyScore(entry.title, (m.title && m.title.romaji) || '')); if (s > bestScore) { bestScore = s; best = m; } });
  if (!best || bestScore < 0.6) return 0;
  entry.anilistId = best.id;
  if (!entry.synopsis) entry.synopsis = cleanAniText(best.description).slice(0, 4000);
  await saveLibrary();
  return best.id;
}
const reviewTranslationCache = new Map();
function splitTranslationChunks(text, max=430) {
  const words = String(text || '').split(/(\s+)/); const chunks = []; let cur = '';
  for (const w of words) { if (cur.length + w.length > max && cur.trim()) { chunks.push(cur); cur = ''; } cur += w; }
  if (cur.trim()) chunks.push(cur); return chunks;
}
const TRANS_KEY = 'anime-ranking-trans-v1';
function transHash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36) + s.length; }
function transLoad() { try { const m = JSON.parse(localStorage.getItem(TRANS_KEY) || '{}'); return m && typeof m === 'object' ? m : {}; } catch (_) { return {}; } }
function transSave(map) { const keys = Object.keys(map); while (keys.length > 80) delete map[keys.shift()]; try { localStorage.setItem(TRANS_KEY, JSON.stringify(map)); } catch (_) {} }
async function translateAniReview(text) {
  const source = String(text || '').trim(); if (!source) return source;
  const target = uiPrefs.lang || 'en', key = target + '|' + transHash(source);
  if (reviewTranslationCache.has(key)) return reviewTranslationCache.get(key);
  const saved = transLoad(); if (typeof saved[key] === 'string') { reviewTranslationCache.set(key, saved[key]); return saved[key]; }
  const chunks = splitTranslationChunks(source); const translated = [];
  for (const chunk of chunks) {
    const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(chunk) + '&langpair=autodetect|' + encodeURIComponent(target);
    const res = await fetch(url, {headers:{'Accept':'application/json'}}); if (!res.ok) { const e = new Error('translation'); e.quota = res.status === 429; throw e; }
    const data = await res.json(); const value = data && data.responseData && data.responseData.translatedText;
    if (!value || Number(data.responseStatus) >= 400 || /MYMEMORY WARNING/i.test(value)) { const e = new Error('translation'); e.quota = Number(data && data.responseStatus) === 429 || /MYMEMORY WARNING/i.test(value || ''); throw e; }
    translated.push(value);
  }
  const result = translated.join(''); reviewTranslationCache.set(key, result);
  const map = transLoad(); map[key] = result; transSave(map); return result;
}
function buildPlotCard(entry) {
  const card = entryCard(t('plot.title'));
  const body = document.createElement('div'); card.append(body);
  const msg = document.createElement('div'); msg.className = 'field-help';
  const paintPlot = () => {
    body.innerHTML = '';
    if (entry.synopsis) { const p = document.createElement('div'); p.className = 'pv-review'; p.textContent = entry.synopsis; body.append(p); }
    else {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-secondary btn-sm'; b.textContent = t('plot.load');
      b.addEventListener('click', async () => {
        b.disabled = true; msg.textContent = t('searching');
        try { const id = await resolveAniListId(entry); if (!id) { msg.textContent = t('plot.nf'); b.disabled = false; return; } if (!entry.synopsis) { entry.synopsis = await discGetDescription(id); await saveLibrary(); } msg.textContent = ''; paintPlot(); }
        catch (err) { msg.textContent = err && err.retry ? t('net.limitwait', {n:err.retry}) : t('disc.error'); b.disabled = false; }
      });
      body.append(b);
    }
  };
  paintPlot();
  const revBox = document.createElement('div'); revBox.style.marginTop = '12px';
  const rb = document.createElement('button'); rb.type = 'button'; rb.className = 'btn btn-quiet btn-sm'; rb.textContent = t('rev.show');
  rb.addEventListener('click', async () => {
    rb.disabled = true; msg.textContent = t('rev.loading'); revBox.innerHTML = '';
    try {
      const id = await resolveAniListId(entry);
      if (!id) { msg.textContent = t('plot.nf'); rb.disabled = false; return; }
      const data = await aniQuery(`query{Media(id:${Number(id)},type:ANIME){reviews(limit:5,sort:[RATING_DESC]){nodes{summary body(asHtml:false) score user{name}}}}}`);
      const nodes = (data.Media && data.Media.reviews && data.Media.reviews.nodes) || [];
      msg.textContent = '';
      const warn = document.createElement('div'); warn.className = 'field-help'; warn.textContent = t('rev.warn'); revBox.append(warn);
      if (!nodes.length) { const n = document.createElement('div'); n.className = 'field-help'; n.textContent = t('rev.none'); revBox.append(n); }
      nodes.forEach(r => {
        const d = document.createElement('details'); d.className = 'rev-item';
        const originalSummary = cleanAniText(r.summary) || t('rev.untitled'), originalBody = cleanAniText(r.body).slice(0, 3000);
        const s = document.createElement('summary'); s.textContent = originalSummary;
        const meta = document.createElement('div'); meta.className = 'rev-meta'; meta.textContent = [r.score ? `${r.score}/100` : '', r.user && r.user.name ? t('rev.by', {user:r.user.name}) : ''].filter(Boolean).join(' · ');
        const p = document.createElement('p'); p.textContent = originalBody;
        const translate = document.createElement('button'); translate.type = 'button'; translate.className = 'btn btn-quiet btn-sm rev-translate'; translate.textContent = t('rev.translate');
        const note = document.createElement('div'); note.className = 'field-help rev-translate-note'; note.textContent = t('rev.autonote');
        let bodyHead = originalBody, bodyRest = '';
        if (originalBody.length > 1500) { let i = originalBody.lastIndexOf(' ', 1500); if (i < 900) i = 1500; bodyHead = originalBody.slice(0, i); bodyRest = originalBody.slice(i); }
        const restBtn = document.createElement('button'); restBtn.type = 'button'; restBtn.className = 'btn btn-quiet btn-sm hidden'; restBtn.textContent = t('rev.rest');
        let translated = false, translatedSummary = '', translatedBody = '', restDone = false;
        const paintTranslated = () => { s.textContent = translatedSummary; p.textContent = translatedBody + (bodyRest && !restDone ? ' …' : ''); restBtn.classList.toggle('hidden', !bodyRest || restDone); };
        translate.addEventListener('click', async () => {
          if (translated) { s.textContent = originalSummary; p.textContent = originalBody; translated = false; restBtn.classList.add('hidden'); translate.textContent = t('rev.translate'); return; }
          translate.disabled = true; translate.textContent = t('rev.translating'); note.textContent = t('rev.autonote');
          try {
            let head; [translatedSummary, head] = await Promise.all([translateAniReview(originalSummary), translateAniReview(bodyHead)]);
            translatedBody = head; restDone = false; translated = true; paintTranslated(); translate.textContent = t('rev.original');
          } catch (err) { translate.textContent = t('rev.translate'); note.textContent = err && err.quota ? t('rev.quota') : t('rev.translatefail'); }
          finally { translate.disabled = false; }
        });
        restBtn.addEventListener('click', async () => {
          restBtn.disabled = true;
          try { const more = await translateAniReview(bodyRest); translatedBody = translatedBody + more; restDone = true; paintTranslated(); }
          catch (err) { note.textContent = err && err.quota ? t('rev.quota') : t('rev.translatefail'); }
          finally { restBtn.disabled = false; }
        });
        d.append(s, meta, p, translate, restBtn, note); revBox.append(d);
      });
      rb.classList.add('hidden');
    } catch (err) { msg.textContent = err && err.retry ? t('net.limitwait', {n:err.retry}) : t('disc.error'); rb.disabled = false; }
  });
  card.append(msg, rb, revBox);
  return card;
}

/* ===== 7.4.2 editor controls ===== */
function syncEditorControls() {
  const st = $('libraryStatusInput'), rt = $('libraryRatingInput'), chips = $('statusChips'), box = $('starRate');
  if (chips && st) {
    chips.innerHTML = '';
    [...st.options].forEach(o => { const b = document.createElement('button'); b.type = 'button'; b.className = 'edit-chip' + (st.value === o.value ? ' active' : ''); b.textContent = o.textContent; b.addEventListener('click', () => { st.value = o.value; syncEditorControls(); }); chips.append(b); });
  }
  if (box && rt) {
    box.innerHTML = '';
    const val = Number(rt.value) || 0, stars = document.createElement('div'); stars.className = 'stars'; stars.setAttribute('role', 'slider'); stars.setAttribute('aria-label', t('field.rating')); stars.setAttribute('aria-valuemin', '0'); stars.setAttribute('aria-valuemax', '10'); stars.setAttribute('aria-valuenow', String(val)); stars.tabIndex = 0;
    for (let i = 1; i <= 10; i++) { const s = document.createElement('span'); s.className = 'star'; const f = document.createElement('span'); f.className = 'fill'; f.style.width = val >= i ? '100%' : val >= i - 0.5 ? '50%' : '0'; s.append(f); stars.append(s); }
    const label = document.createElement('span'); label.className = 'star-val'; label.textContent = val ? `${val}/10` : t('ent.norating');
    const clear = document.createElement('button'); clear.type = 'button'; clear.className = 'star-clear'; clear.textContent = t('ent.norating'); clear.classList.toggle('hidden', !val);
    clear.addEventListener('click', () => { rt.value = ''; syncEditorControls(); });
    const pick = ev => { const r = stars.getBoundingClientRect(); const x = Math.min(Math.max(ev.clientX - r.left, 0), r.width - 0.01); const per = r.width / 10; const i = Math.floor(x / per); const half = (x - i * per) < per / 2; const v = i + (half ? 0.5 : 1); rt.value = String(v); syncEditorControls(); };
    stars.addEventListener('click', pick);
    stars.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const nv = Math.min(10, Math.max(0, (Number(rt.value) || 0) + (e.key === 'ArrowRight' ? 0.5 : -0.5))); rt.value = nv ? String(nv) : ''; syncEditorControls(); $('starRate')?.querySelector('.stars')?.focus(); e.preventDefault(); } });
    box.append(stars, label, clear);
  }
}
const _openLibraryEditorBase = openLibraryEditor;
openLibraryEditor = function (...a) { const r = _openLibraryEditorBase.apply(this, a); syncEditorControls(); return r; };
/* ===== 8.0: swipe between the main sections ===== */
const SWIPE_ORDER = ['home', 'library', 'discover', 'calendar', 'profile'];
function swipeAllowed(target) {
  if (!SWIPE_ORDER.includes(currentSection)) return false;
  if (document.querySelector('.overlay.open, .drawer.open')) return false;
  if (typeof drag !== 'undefined' && drag) return false;
  let el = target instanceof Element ? target : null;
  if (el && el.closest('input, textarea, select, [contenteditable], .discover-featured, .cal-strip, .chip-title')) return false;
  for (; el && el !== document.body; el = el.parentElement) {
    if (el.scrollWidth > el.clientWidth + 2) { const ox = getComputedStyle(el).overflowX; if (ox === 'auto' || ox === 'scroll') return false; }
  }
  return true;
}
(function () {
  let sx = 0, sy = 0, st = 0, ok = false;
  document.addEventListener('touchstart', e => { if (e.touches.length !== 1) { ok = false; return; } const p = e.touches[0]; sx = p.clientX; sy = p.clientY; st = Date.now(); ok = swipeAllowed(e.target); }, {passive:true});
  document.addEventListener('touchcancel', () => { ok = false; }, {passive:true});
  document.addEventListener('touchend', e => {
    if (!ok) return; ok = false;
    const p = e.changedTouches[0], dx = p.clientX - sx, dy = p.clientY - sy;
    if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.7 || Date.now() - st > 700) return;
    const i = SWIPE_ORDER.indexOf(currentSection), n = i + (dx < 0 ? 1 : -1);
    if (n < 0 || n >= SWIPE_ORDER.length) return;
    showSection(SWIPE_ORDER[n]);
    const sec = $(SECTION_IDS[SWIPE_ORDER[n]]);
    if (sec) { const c = dx < 0 ? 'swipe-in-r' : 'swipe-in-l'; sec.classList.add(c); setTimeout(() => sec.classList.remove(c), 300); }
  }, {passive:true});
})();
/* ============ INIT ============ */
async function prepareGithubCleanStart() {
  if (!location.hostname.endsWith('.github.io')) return;
  const marker = 'anime-ranking-public-clean-76';
  try { if (localStorage.getItem(marker) === '1') return; } catch (_) { return; }
  [STORAGE_KEY, ORDER_KEY, PROMPT_KEY, PREFS_KEY, LIBRARY_KEY, HISTORY_KEY, META_KEY, SEARCH_CACHE_KEY, 'anime-ranking-disc-recent', 'anime-ranking-tour-seen'].forEach(k => { try { localStorage.removeItem(k); } catch (_) {} });
  try { await idbSet(LIBRARY_KEY, []); await idbSet(SEARCH_CACHE_KEY, {}); } catch (_) {}
  try { localStorage.setItem(marker, '1'); } catch (_) {}
}
async function init() {
  await prepareGithubCleanStart();
  loadUiPrefs();
  if (!uiPrefs.theme) uiPrefs.theme = 'auto';
  applyTheme(); loadHistory(); applyI18n();
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    tiers = saved ? cleanTiers(JSON.parse(saved)) : [];
    try { const o = JSON.parse(localStorage.getItem(ORDER_KEY) || '[]'); order = Array.isArray(o) ? o.filter(x => typeof x === 'string') : []; } catch (e) { order = []; }
    try { const p = localStorage.getItem(PROMPT_KEY); if (p && p.trim()) promptEnd = migratePrompt(p); } catch (e) {}
    syncOrder();
    if (!saved && !saveTiers()) showStatus(t('unable.save'));
  } catch (e) { tiers = []; saveTiers(); showToast(t('data.invalid')); }
  try { if (localStorage.getItem(META_KEY) === null && tiers.flat().length) saveMeta({lastBackupAt:0, changes:5, snoozeUntil:0}); } catch (_) {}
  render(); renderLibrary(); renderStats(); renderColorSettings(); updateOnlineSettings(); updateColorToggle();
  loadLibraryData().then(() => {
    render(); renderLibrary();
    if (currentSection === 'profile') renderStats();
    updateStorageInfo();
  }).catch(() => {});
  requestPersistentStorage();
  setTimeout(() => { if (!tourSeen()) startTour(); }, 700);
  $('jumpFab')?.classList.remove('hidden');
}
init();


