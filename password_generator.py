
import random

letters = list("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ")
numbers = list("0123456789")
symbols = list("!@#$%^&*()_+-")

print("Welcome to the Password Generator!")

nr_letters = int(input("How many letters would you like? "))
nr_numbers = int(input("How many numbers would you like? "))
nr_symbols = int(input("How many symbols would you like? "))

password = []

for char in range(nr_letters):
    password.append(random.choice(letters))

for char in range(nr_numbers):
    password.append(random.choice(numbers))

for char in range(nr_symbols):
    password.append(random.choice(symbols))

random.shuffle(password)

# Converting the list into a string
final_password = ""

for char in password:
    final_password += char

print("Your generated password is:", final_password)
