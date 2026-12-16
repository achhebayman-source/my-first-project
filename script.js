
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #0b1020;
  color: white;
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 260px;
  background: #11182b;
  padding: 25px 18px;
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.sidebar h2 {
  font-size: 23px;
  margin-bottom: 20px;
}

.sidebar h2 span {
  color: #8b7cff;
}

.sidebar h3 {
  color: #8994ad;
  font-size: 12px;
  margin-top: 20px;
}

.sidebar button {
  background: transparent;
  border: 0;
  color: #dce2f1;
  padding: 12px;
  text-align: left;
  border-radius: 9px;
  cursor: pointer;
}

.sidebar button:hover {
  background: #252e49;
}

.sidebar .new-chat {
  background: #7665ed;
  text-align: center;
  color: white;
}

.sidebar-footer {
  margin-top: auto;
  color: #75809b;
  font-size: 12px;
}

.main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 25px;
}

header {
  display: flex;
  justify-content: space-between;
  padding-bottom: 20px;
  border-bottom: 1px solid #26304a;
}

.status {
  color: #50d6a1;
  font-size: 13px;
}

.chat {
  flex: 1;
  overflow-y: auto;
  padding: 35px 0;
}

.welcome {
  text-align: center;
  margin: 90px auto 35px;
}

.welcome h1 {
  font-size: 32px;
  margin-bottom: 15px;
}

.welcome p {
  color: #a6b0c7;
}

.messages {
  max-width: 850px;
  margin: auto;
}

.message {
  padding: 16px;
  border-radius: 12px;
  margin: 15px 0;
  line-height: 1.6;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.user {
  background: #302b59;
  margin-left: 12%;
}

.ai {
  background: #18243b;
  margin-right: 12%;
}

form {
  display: flex;
  max-width: 850px;
  width: 100%;
  margin: auto;
  gap: 10px;
}

input {
  flex: 1;
  min-width: 0;
  padding: 17px;
  border: 1px solid #35415d;
  border-radius: 12px;
  background: #151e33;
  color: white;
  outline: none;
}

form button {
  padding: 0 22px;
  border: 0;
  border-radius: 12px;
  background: #7665ed;
  color: white;
  cursor: pointer;
}

form button:hover {
  background: #9485ff;
}

.disclaimer {
  text-align: center;
  color: #78849e;
  font-size: 11px;
  margin-top: 12px;
}

@media (max-width: 650px) {
  .sidebar {
    width: 75px;
    padding: 15px 7px;
  }

  .sidebar h2 {
    font-size: 12px;
  }

  .sidebar h3,
  .sidebar-footer {
    display: none;
  }

  .sidebar button {
    font-size: 0;
    text-align: center;
  }

  .main {
    padding: 15px 10px;
  }

  .welcome h1 {
    font-size: 23px;
  }
}
