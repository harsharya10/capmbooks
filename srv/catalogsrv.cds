using {capmbooks as mybook} from '../db/booksdatamodel';

service LibrarySrv @(requires:'authenticated-user') {

   entity BooksSet as projection on mybook.Books;
}
