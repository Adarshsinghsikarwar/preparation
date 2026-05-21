  1. vim text.txt - these will open the file or create it if it doesn't exist
  2. esc + :q - quit vim
  3. i : for insert mode and esc for exit from any mode.
  4. :q! : quit without saving
  5. :wq : write and save and quit
  6. :w : write and save
  7. l : move right
  8. h : move left
  9. k : move up
  10. j : move down
  11. vim advetures 
  12. esc + dd : delete the line
  13. gg : move to the beginning of the file
  14. G : move to the end of the file
  15. 4w : move forward 4 words
  16. d2w : delete 2 words
  17. yy : copy the line
  18. p : paste the line
  19. :%s/old/new/g : replace all occurrences of old with new in the entire file 

  20. vi ~/.vimrc : open the vim configuration file for editing
  21. - :syntax on
      - set number
      - set autoindent
      - filetype plugin indent on
      - set tabstop=4 softtabstop=4 
      - set shiftwidth=4
      - :se mouse=a
      - colorscheme murphy

    22. tail group.txt : view the last few lines of the file

    23. tail -n 3 group.txt : view the last 3 lines of the file

    24. tail -f group.txt : continuously monitor the file for new lines being added
    25. head group.txt : view the first few lines of the file

    26. echo "adarsh"

    27. echo "adarsh" > file.txt : write the string "adarsh" to file.txt, overwriting any existing content

    28. ls > dump.txt
    
    # pippping 

    1. ls | grep "txt
    2. ps aux
    3. ps aux | grep chrome
    4. cp test.txt new_file.txt
    5. mv new_file.txt ./new_file.txt
    6. mv is use for moving content and also renanming files and directories

    # zip the files

    1. tar -cf archive.zip 1.txt 2.txt
    2. tar -zcf archive. 1.txt 2.txt

    3. tar -xvzf archive.zip : extract the contents of the zip file
    4. tar xf archive.zip -C extract  : extract the contents of the zip file without showing the details