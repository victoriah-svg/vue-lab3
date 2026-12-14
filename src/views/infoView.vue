<template>
  <div class="page-content">
    <article>
      <h1>Info om mitt arbete med vue</h1>
      <p>
        Jag har verkligen tyckt om att jobba med vue. Då vi tidigare i
        programmet arbetat med angualar och jag själv använt mig av .NET Core
        blazor Webassambly såg jag många likheter. Jag tycker speciellt om att
        strukturen blir väldigt tydlig med de olika komponenterna och vyerna.
        Det blir väldigt mycket enklare att snabbt förstå vilken kod som gör vad
        och vilken styling som hör till vad. Det enda som jag skulle säga är en
        motgång är att det är mitt första projekt med vue så det tog ett litet
        tag att förstå alla olika funktionaliteter som finns. Men det var en
        mycket positiv upplevelse överlag.
      </p>
    </article>
    <br />
    <br />
    <article>
      <h2>Installation</h2>
      <p>
        Jag skapade en ny mapp, öppnade terminalen i den mappen och skrev:
        <br /><br />
        npm create vue@latest
        <br /><br />
        Därefter satte jag ett namn på projektet, valde att aktivera SPA för
        routing och valde att inte implementera någon exempelkod.
        <br /><br />
        Därefter körde jag kommandona enligt instruktionerna:
        <br /><br />
        cd mitt-projekt
        <br /><br />
        npm install
        <br /><br />
        Därefter öppnade jag projektet i Visual Studio Code och körde kommandot
        för att öppna en utvecklingsserver:
        <br /><br />
        npm run dev
        <br /><br />
        Därefter kunde jag börja skapa kod för projektet.
      </p>
    </article>
  </div>
</template>

<script setup></script>

<style scoped>
h1 {
  text-align: left;
  font-size: 1.8em;
  color: #98472d;
  margin-top: 0;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 2px solid #e7d5c4;
}

.page-content {
  max-width: 900px;
  margin: 40px auto;
  padding: 20px;
}

/* Korten */
article {
  background-color: #fffaf3;
  padding: 30px 35px;
  border-radius: 14px;
  border: 1px solid #e7d5c4;
  box-shadow: 0 4px 12px rgba(38, 63, 59, 0.08);
  margin-bottom: 30px;
  transition: 0.3s ease;
}

/* Liten hover-effekt */
article:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(38, 63, 59, 0.13);
}

/* Underrubriker */
h2 {
  color: #98472d;
  font-size: 1.5em;
  margin-top: 0;
  margin-bottom: 20px;
  border-bottom: 2px solid #e7d5c4;
  padding-bottom: 12px;
}

/* Brödtext */
p {
  color: #263f3b;
  font-size: 16px;
  line-height: 1.8;
}

/* Responsiv design */
@media (max-width: 600px) {
  .page-content {
    padding: 15px;
    margin: 20px auto;
  }

  article {
    padding: 22px;
  }

  h1 {
    font-size: 1.6em;
  }
}
</style>
