# ******************************************************
# nazwa klasy: Film
# pola:
# title - tytuł filmu
# downloads - liczba pobranych utworów
# metody:
# set_title, void - zmienia tytul filmu
# get_title, tytul filmu - zwraca tytul filmu
# get_downloads, liczbe pobran filmu - zwraca liczbe pobran filmu
# add_downloads, void - dodaje 1 do liczby pobran filmu
# informacje: klasa przechowuje tytul i liczbe pobran filmu
# autor:       27
# *****************************************************
class Film:
    def __init__(self):
        self.title = ""
        self.downloads = 0

    def set_title(self,_title):
        self.title = _title

    def get_title(self):
        return self.title

    def get_downloads(self):
        return self.downloads

    def add_downloads(self):
        self.downloads += 1

film = Film()
print(film.get_title())
print(film.get_downloads())
film.set_title("Kac Vegas")
print(film.get_title())
print(film.get_downloads())
film.add_downloads()
print(film.get_downloads())

