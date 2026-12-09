#!/bin/bash
#Program Name: patelProject2.sh
#Date: 3/21/26
#Author: Pratham Patel
#Description: collects user data(first name, last name, and date) and creates an output file. It also lists /dev contents, counts each line, and copies log files 
#input:firstname, lastname, and date 
#output:user file, fileDev.txt, filedevcount.txt, and copied log files

#store  the main project directory
projectDirectory="/root/scripts/Project2"

#Ask user for first name
echo "Enter you first name :"
#variable where users first name will be stored
read firstName

#ask user for last name
echo "Enter your last name:"
#variable where users last name will be stored
read lastName

#ask user for date in military time
echo "Enter the date in military time (05MR26):"
#variable where the date will be stored
read myDate

#builds file name for the user info file inside data directory
userFile="/root/scripts/Project2/data/$firstName-$lastName-$myDate.txt"

#writes first name into output file
echo "First Name: $firstName" > "$userFile"

#appends the last name into the  output file 
echo "Last Name: $lastName" >> "$userFile"

#appends the date into the output file
echo "Date: $myDate" >> "$userFile"
#message to show file was created 
echo "file created."

#lists cotents of /dev and saves to fileDev.txt in the data directory 
ls /dev > "$projectDirectory/data/fileDev.txt"

#variable for output file with numbered results
lineCount="$projectDirectory/data/fileDevCount.txt"

#clears the counted output file before writing
> "$lineCount"

#puts counter variable at 1
count=1

#loop will read each line from fileDev.txt
while read line
do 
	#writes the current count and line into counted output file 
	echo "$count: $line" >> "$lineCount"

#increment counter variable
count=$((count + 1))

#uses fileDev.txt as input for the loop
done < "$projectDirectory/data/fileDev.txt"

echo " /dev files listed and created"

#copies all regular files from /var/log into the logs filder and skips compressed files 
find /var/log -maxdepth 1 -type f ! -name "*gz" -exec cp {} "$projectDirectory/logs/" \;

echo "log files copied to logs directory "





